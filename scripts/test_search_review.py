import tempfile
import unittest
import zipfile
import re
from pathlib import Path
from search_review import report, describe


class SearchReview(unittest.TestCase):
    def test_export(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / 'test.zip'
            with zipfile.ZipFile(path, 'w') as z:
                z.writestr('Queries.csv', '热门查询,点击次数,展示次数\nOwenGo,0,0\n"foo, bar",1,4')
                z.writestr('Pages.csv', 'Top pages,Clicks,Impressions\nhttps://playbook.owengo.space/b2b-meta-ads/tools/?x=1,0,3')
            totals, pages = report(path, re.compile('owengo', re.I))
            self.assertIn('25.00%', describe(totals['非品牌查询']))
            self.assertIn('—', describe(totals['品牌查询']))
            self.assertEqual(dict(pages), {'/b2b-meta-ads/tools/': 3})


if __name__ == '__main__':
    unittest.main()
