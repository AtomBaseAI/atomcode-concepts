import type { Topic } from '../../lib/types';

import { topic as t01 } from './introduction-to-sql';
import { topic as t02 } from './ddl-in-sql';
import { topic as t03 } from './data-types-and-constraints';
import { topic as t04 } from './dml-in-sql';
import { topic as t05 } from './select-basics';
import { topic as t06 } from './filtering-with-where';
import { topic as t07 } from './sorting-and-limiting';
import { topic as t08 } from './aggregate-functions';
import { topic as t09 } from './group-by-and-having';
import { topic as t10 } from './inner-and-outer-joins';
import { topic as t11 } from './cross-and-self-joins';
import { topic as t12 } from './subqueries-in-sql';
import { topic as t13 } from './set-operations';
import { topic as t14 } from './ctes-in-sql';
import { topic as t15 } from './window-functions';
import { topic as t16 } from './views-in-sql';
import { topic as t17 } from './indexes-and-performance';
import { topic as t18 } from './transactions-and-acid';
import { topic as t19 } from './stored-procedures-and-functions';
import { topic as t20 } from './triggers-and-events';

/* All 20 course modules, in curriculum order. */
export const topics: Topic[] = [
  t01,
  t02,
  t03,
  t04,
  t05,
  t06,
  t07,
  t08,
  t09,
  t10,
  t11,
  t12,
  t13,
  t14,
  t15,
  t16,
  t17,
  t18,
  t19,
  t20,
];
