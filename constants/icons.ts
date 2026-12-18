import home from '@/assets/icons/home.svg'
import insights from '@/assets/icons/insights.svg'
import profile from '@/assets/icons/profile.svg'
import sessionHistory from '@/assets/icons/session-history.svg'
import startSession from '@/assets/icons/start-session.svg'

import homeFocused from '@/assets/icons/homeFocused.svg'
import insightsFocused from '@/assets/icons/insightsFocused.svg'
import profileFocused from '@/assets/icons/profileFocused.svg'
import sessionHistoryFocused from '@/assets/icons/session-historyFocused.svg'

import arrowDownDisabled from '@/assets/icons/arrow-down-disabled.svg'
import arrowDown from '@/assets/icons/arrow-down.svg'
import buttonGo from '@/assets/icons/button-go.svg'
import checkbox from '@/assets/icons/checkbox.svg'
import checkmark from '@/assets/icons/checkmark.svg'
import close from '@/assets/icons/close.svg'
import close2 from '@/assets/icons/close2.svg'
import exercise from '@/assets/icons/exercise.svg'
import expand from '@/assets/icons/expand.svg'
import menu from '@/assets/icons/menu.svg'
import settings from '@/assets/icons/settings.svg'
import threedotmenu from '@/assets/icons/three-dot-menu.svg'
import next from '@/assets/icons/next.svg'
import previous from '@/assets/icons/previous.svg'
import plus from '@/assets/icons/plus.svg'
import minus from '@/assets/icons/minus.svg'

export const icons = {
  notFocused: {
    home,
    sessionHistory,
    startSession,
    insights,
    profile,
  },
  Focused: {
    homeFocused,
    sessionHistoryFocused,
    insightsFocused,
    profileFocused,
  },
  exercise,
  checkmark,
  settings,
  close,
  close2,
  buttonGo,
  arrowDown,
  arrowDownDisabled,
  checkbox,
  expand,
  menu,
  threedotmenu,
  next,
  previous,
  plus,
  minus,
} as const

export type IconKey = keyof typeof icons
