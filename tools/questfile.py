"""Reader of the MH3U .quest files (romfs quest/us/q_NNNNN.quest, 'QTDS' version 5), in the order of the game's loader
rQuestData_vf11 (USA 0x15bc4c). Fields are named after the object offsets the loader stores them at (obj+0x150+X)."""
import struct

LANGS = ['en', 'fr', 'de', 'it', 'es']   # order of the 5 strings of each text field (checked on the titles)


class Q:
    def __init__(self, b):
        self.b, self.o = b, 0

    def t(self, fmt):
        v = struct.unpack_from('<' + fmt, self.b, self.o); self.o += struct.calcsize('<' + fmt)
        return v if len(v) > 1 else v[0]

    def s(self):
        out = []
        for _ in range(5):
            n = self.t('I'); out.append(self.b[self.o:self.o + n].decode('utf8', 'replace').rstrip('\0')); self.o += n
        return out


def parse(b):
    q = Q(b)
    assert q.t('II') == (0x53445451, 5)
    d = {}
    d['title'] = q.s(); d['no'] = q.t('H')                       # +0x14
    d['s18'] = q.s(); d['b2c'] = q.t('BB')
    d['s30'] = q.s(); d['h44'] = q.t('h')
    d['s48'] = q.s(); d['h5c'] = q.t('HHH')
    d['s64'] = q.s(); d['s78'] = q.s(); d['b8c'] = q.t('BB')
    d['u90'] = q.t('II')
    d['mon'] = [q.t('11B') for _ in range(5)]                    # +0x98 + 11*i: monster, ..., +8 size, +9 size table
    d['bcf'] = q.t('6B')
    d['l140'], d['l1c0'] = [], []
    for _ in range(32):
        d['l140'].append(q.t('HBB')); d['l1c0'].append(q.t('HBB'))
    d['ue0'] = q.t('5I')
    d['bf4'] = q.t('4B')
    d['hfa'] = q.t('8H')
    d['u10c'] = q.t('4I'); d['h11c'] = q.t('6H'); d['u10c_0'] = q.t('I'); d['u128'] = q.t('I'); d['h12c'] = q.t('H')
    d['l130'] = [q.t('IHH') for _ in range(2)]
    d['h792'], d['h790'] = q.t('HH')
    d['u798'] = q.t('II'); d['u7a0'] = q.t('II'); d['b7a8'] = q.t('B')
    d['rest'] = b[q.o:]
    return d
