"""Python 3.10+, jsonschema. Usage: python validate.py [curriculum.json]."""
import json, sys
from pathlib import Path
from collections import Counter
from jsonschema import Draft202012Validator
P=Path(__file__).resolve().parent

def validate(d,s):
    errors=[f'{list(e.absolute_path)}: {e.message}' for e in Draft202012Validator(s).iter_errors(d)]
    if errors: return errors,[]
    entries=d['entries']; by={e['id']:e for e in entries}; paths={p['id']:p for p in d['pathways']}; warnings=[]
    if len(by)!=len(entries):errors.append('Duplicate entry ID')
    if len(paths)!=len(d['pathways']):errors.append('Duplicate pathway ID')
    for e in entries:
        i=e['id']
        if e['category'] in e['relatedCategories']:errors.append(f'{i}: main category repeated')
        for f in ('prerequisites','next','related'):
            for j in e[f]:
                if j==i or j not in by:errors.append(f'{i}: invalid {f} {j}')
                elif f=='prerequisites' and by[j]['level']>e['level']:warnings.append(f'{i}: higher-level prerequisite {j}')
        expected={p['id'] for p in paths.values() if i in p['steps']}
        if set(e['pathways'])!=expected:errors.append(f'{i}: pathway membership mismatch')
    active=set(); done=set()
    def visit(i):
        if i in active:errors.append(f'Prerequisite cycle at {i}');return
        if i in done:return
        active.add(i)
        for j in by[i]['prerequisites']:
            if j in by:visit(j)
        active.remove(i);done.add(i)
    for i in by:visit(i)
    for p in paths.values():
        pos={i:k for k,i in enumerate(p['steps'])}
        for i in p['steps']:
            if i not in by:errors.append(f'{p["id"]}: unknown step {i}');continue
            for j in by[i]['prerequisites']:
                if j in pos and pos[j]>=pos[i]:errors.append(f'{p["id"]}: prerequisite {j} comes after {i}')
                elif j not in pos:warnings.append(f'{p["id"]}: external prerequisite {j} for {i}')
    return errors,warnings
if __name__=='__main__':
    d=json.loads(Path(sys.argv[1] if len(sys.argv)>1 else P/'curriculum.json').read_text(encoding='utf8')); s=json.loads((P/'curriculum.schema.json').read_text(encoding='utf8'))
    Draft202012Validator.check_schema(s)
    errors,warnings=validate(d,s)
    for e in errors:print('ERROR:',e)
    for w in warnings:print('NOTE:',w)
    print('Entries:',len(d['entries']),'Pathways:',len(d['pathways']))
    print('Level counts:',dict(sorted(Counter(e['level'] for e in d['entries']).items())))
    print('Category counts:',dict(Counter(e['category'] for e in d['entries'])))
    print('Validation:', 'FAIL' if errors else 'PASS', '| Errors:',len(errors),'| Notes:',len(warnings))
    sys.exit(bool(errors))
