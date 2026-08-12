import { SearchOption } from "./SearchOption";
import { Dates } from "./Dates";

/** searchCriteria */
export interface SearchCriteria {
    /** searchOption */
    searchOption?: SearchOption;
    /** dates[] */
    dates?: Array<Dates>;
}
