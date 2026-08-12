import { Dumbo } from "./Dumbo";
import { SearchOption } from "./SearchOption";

/** sortCriteria */
export interface SortCriteria {
    /** dumbo */
    dumbo?: Dumbo;
    /** sortOption[] */
    sortOption?: Array<SearchOption>;
}
