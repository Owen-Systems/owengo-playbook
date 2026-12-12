"""Local comparison of two single-period Google Search Console CSV exports."""
import argparse
import csv
import io
import re
import sys
import zipfile
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit


def tables(path):
    if path.is_dir():
        for file in path.glob('*.csv'):
            yield file.read_bytes()
    else:
        with zipfile.ZipFile(path) as archive:
            for entry in archive.infolist():
                if entry.filename.lower().endswith('.csv') and entry.file_size < 20000000:
                    yield archive.read(entry)


def report(path, brand):
    groups = defaultdict(lambda: [0, 0, 0])
    pages = defaultdict(int)
    seen = set()
    for data in tables(path):
        rows = csv.reader(io.StringIO(data.decode('utf-8-sig')))
        header = [h.strip().lower() for h in next(rows, [])]
        if not header:
            continue
        if header[0] in ('top queries', 'queries', '热门查询', '热门查询词', '查询', '查询次数'):
            kind = 'queries'
        elif header[0] in ('top pages', 'pages', '热门网页', '网页', '热门页面'):
            kind = 'pages'
        else:
            continue
        if kind in seen:
            raise ValueError('每个时间段只能包含一份查询表和一份网页表')
        seen.add(kind)
        def column(*names):
            matches = [i for i, name in enumerate(header) if name in names]
            if len(matches) != 1:
                raise ValueError('请导出单个周期的点击和展示列，支持简体中文和英文')
            return matches[0]
        ci = column('clicks', '点击次数', '点击量', '点击数')
        ii = column('impressions', '展示次数', '展示量', '展示数')
        for row in rows:
            if not row:
                continue
            clicks, impressions = [int(row[i].replace(',', '')) for i in (ci, ii)]
            if min(clicks, impressions) < 0:
                raise ValueError('计数不能为负')
            if kind == 'queries':
                group = '品牌查询' if brand.search(row[0]) else '非品牌查询'
            else:
                url = urlsplit(row[0])
                if url.hostname != 'playbook.owengo.space':
                    raise ValueError('网页表中出现其他域名，请检查资源')
                route = url.path.split('/')
                section = route[2] if len(route) > 2 else ''
                group = '页面 / ' + (section if section in {
                    'tools', 'templates', 'chapters', 'troubleshooting', 'experiments'
                } else '其他')
                if not clicks:
                    pages[url.path] += impressions
            counts = groups[group]
            counts[0] += clicks
            counts[1] += impressions
            counts[2] += int(clicks > 0)
    if seen != {'pages', 'queries'}:
        raise ValueError('未找到单周期网页和查询 CSV，请使用完整效果报告')
    return groups, pages


def describe(values):
    if values is None:
        return '无导出行'
    clicks, shown, positive = values
    rate = f'{clicks/shown:.2%}' if shown else '—'
    return f'{clicks} 点击 / {shown} 展示 / CTR {rate} / 有点击行 {positive}'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='比较两个等长周期的 GSC 导出 ZIP 或文件夹')
    parser.add_argument('previous', type=Path)
    parser.add_argument('current', type=Path)
    parser.add_argument('--brand', default=r'owen[\s.-]*go|欧文')
    opts = parser.parse_args()
    try:
        brand = re.compile(opts.brand, re.I)
        old, _ = report(opts.previous, brand)
        new, pages = report(opts.current, brand)
    except (ValueError, IndexError, OSError, zipfile.BadZipFile, re.error, csv.Error):
        sys.exit('读取失败。请检查品牌表达式、站点域名和两份单周期的中英文 UTF-8 CSV 导出。')
    print('仅统计导出行，前期 → 本期。网页与查询分别汇总，不能相加。')
    for key in sorted(old.keys() | new.keys()):
        print(key, describe(old.get(key)), '→', describe(new.get(key)))
    print('本期有展示但零点击的页面，优先核对查询意图、排名及标题')
    for route in sorted(pages, key=pages.get, reverse=True)[:10]:
        if pages[route] and re.fullmatch(r'/[a-z0-9/-]*', route):
            print(route, pages[route])
