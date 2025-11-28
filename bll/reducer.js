const SET_NUMBERS_FOR_TEST_ARR = 'SET_NUMBERS_FOR_TEST_ARR'
const SET_ANSWER = 'SET_ANSWER'
const SET_CURRENT_ANSWER = 'SET_CURRENT_ANSWER'
const SET_CURRENT_QUESTION = 'SET_CURRENT_QUESTION'
const SET_FIRST_MULTIPLIER = 'SET_FIRST_MULTIPLIER'
const SET_SECOND_MULTIPLIER = 'SET_SECOND_MULTIPLIER'
const SET_HARD = 'SET_HARD'
const SET_FOR_SPEED = 'SET_FOR_SPEED'
const SET_TIMER = 'SET_TIMER'

const initialState = {
  numbersForTestArr: {
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
    8: false,
    9: false,
    10: false,
  },
  answer: {
    1:'',
    2:'',
    3:'',
    4:'',
    5:'',
    6:'',
    7:'',
    8:'',
    9:'',
    10:'',
    11:'',
    12:'',
    13:'',
    14:'',
    15:''
  },
  currentAnswer:'',
  currentQustion: 1,
  firstMultiplier: {
    1:'',
    2:'',
    3:'',
    4:'',
    5:'',
    6:'',
    7:'',
    8:'',
    9:'',
    10:'',
    11:'',
    12:'',
    13:'',
    14:'',
    15:''
  },
  secondMultiplier: {
    1:'',
    2:'',
    3:'',
    4:'',
    5:'',
    6:'',
    7:'',
    8:'',
    9:'',
    10:'',
    11:'',
    12:'',
    13:'',
    14:'',
    15:''
  },
  hard:2,
  forSpeed: true,
  timer:0
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_NUMBERS_FOR_TEST_ARR:
      return { ...state, numbersForTestArr: action.numbersForTestArr };
    case SET_ANSWER:
      return { ...state, answer: action.answer };
    case SET_CURRENT_ANSWER:
      return { ...state, currentAnswer: action.currentAnswer };
    case SET_CURRENT_QUESTION:
      return { ...state, currentQustion: action.currentQustion };
    case SET_FIRST_MULTIPLIER:
      return { ...state, firstMultiplier: action.firstMultiplier };
    case SET_SECOND_MULTIPLIER:
      return { ...state, secondMultiplier: action.secondMultiplier };
    case SET_HARD:
      return { ...state, hard: action.hard };
    case SET_FOR_SPEED:
      return { ...state, forSpeed: action.forSpeed };
    case SET_TIMER:
      return { ...state, timer: action.timer };
    default:
      return state;
  }
};

export const setNumbersForTestArr = numbersForTestArr => ({ type: SET_NUMBERS_FOR_TEST_ARR, numbersForTestArr});
export const setAnswer= answer => ({ type: SET_ANSWER, answer});
export const setCurrentAnswer= currentAnswer => ({ type: SET_CURRENT_ANSWER, currentAnswer});
export const setCurrentQustion= currentQustion => ({ type: SET_CURRENT_QUESTION, currentQustion});
export const setFirstMultiplier= firstMultiplier => ({ type: SET_FIRST_MULTIPLIER, firstMultiplier});
export const setSecondMultiplier= secondMultiplier => ({ type: SET_SECOND_MULTIPLIER, secondMultiplier});
export const setHard= hard => ({ type: SET_HARD, hard});
export const setForSpeed= forSpeed => ({ type: SET_FOR_SPEED, forSpeed});
export const setTimer= timer => ({ type: SET_TIMER, timer});