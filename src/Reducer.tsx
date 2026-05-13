import type { State, Action} from "./Types";
import { History } from "./History";
import { initialState } from "./RPG";


function Reducer(state: State, action: Action): State {

  switch (action.type) {

    case "TAKE_DAMAGE": {
      const dmg = action.payload ?? 0;
      const newHp = Math.max(0, state.hp - dmg);
      return {
        ...state,
        hp: newHp,
        history: History(state.history, `Получил ${dmg} урон`),
      };
    }

    case "HEAL": {
      const heal = action.payload ?? 0;
      const newHp = Math.max(0, state.hp + heal);
      return {...state, hp: newHp, history: History(state.history, `Хилка ${heal}`),
      };
    }

    case "TRAIN": {
      const payload = action.payload ?? { stat: "strength", value: 0 };
      if (payload.stat === "strength") {
        const newStrength = Math.min(100, state.strength + (payload.value ?? 0));
        return {...state,strength: newStrength,history: History(state.history, `Сила +${payload.value ?? 0}`),
        };
      } else {
        const newAgility = Math.min(100, state.agility + (payload.value ?? 0));
        return {...state,agility: newAgility,history: History(state.history, `Ловкость +${payload.value ?? 0}`),
        };
      }
    }

    case "LEVEL_UP": {
      const newStrength = Math.min(100, state.strength + 5);
      const newAgility = Math.min(100, state.agility + 5);
      return {...state,strength: newStrength,agility: newAgility,history: History(state.history, `+5 к силе и к ловкости, повысил уровень на 1`),
      };
    }

    case "RESET":
      return { ...initialState, history: History(state.history, "сбросил") };

    case "HISTORY": {
      return { ...state, history: History(state.history, action.payload) };
    }

    default:
      return state;
  }
}
