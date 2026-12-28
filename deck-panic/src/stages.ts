import { bullpen } from './bullpen'
import { cabin } from './cabin'
import { chase } from './chase'
import { checkin } from './checkin'
import { courses } from './courses'
import { dining } from './dining'
import { elevator } from './elevator'
import { escalator } from './escalator'
import { helipad } from './helipad'
import { kitchen } from './kitchen'
import { lift, piste, pursuit } from './mountain'
import { penthouse } from './penthouse'
import type { StageBuilder } from './stage'
import { walkway } from './walkway'

/** Which builder draws each beat of the route. */
export const stages: Record<string,StageBuilder> = {
  bullpen,corner:bullpen,
  checkin,walkway,escalator,chase,cabin,
  dining,courses,kitchen,
  lift,piste,pursuit,
  elevator,penthouse,helipad,
}
