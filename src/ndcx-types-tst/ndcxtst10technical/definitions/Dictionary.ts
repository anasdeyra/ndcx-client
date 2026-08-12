import { Category } from "./Category";
import { Element } from "./Element";

/** dictionary */
export interface Dictionary {
    /** category */
    category?: Category;
    /** element[] */
    element?: Array<Element>;
}
