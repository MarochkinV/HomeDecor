import {Params} from "@angular/router";
import {ActiveParamsType} from "../../../types/active-params.type";


export class ActiveParamsUtil {
  static processParams(params: Params): ActiveParamsType {
    const activeParams: ActiveParamsType = {types: []};

    if (params && params.hasOwnProperty('types')) {
      activeParams.types = Array.isArray(params['types']) ? params['types'] :
        (params['types'] ? [params['types']] : []);
    }

    if (params && params.hasOwnProperty('heightTo')) {
      activeParams.heightTo = params['heightTo'];
    }

    if (params && params.hasOwnProperty('heightFrom')) {
      activeParams.heightFrom = params['heightFrom'];
    }

    if (params && params.hasOwnProperty('diameterTo')) {
      activeParams.diameterTo = params['diameterTo'];
    }

    if (params && params.hasOwnProperty('diameterFrom')) {
      activeParams.diameterFrom = params['diameterFrom'];
    }

    if (params && params.hasOwnProperty('sort')) {
      activeParams.sort = params['sort'];
    }

    if (params && params.hasOwnProperty('page')) {
      activeParams.page = +params['page'];
    }

    return activeParams;
  }
}
