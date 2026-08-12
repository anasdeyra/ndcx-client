import { Category } from "./Category";
import { MinValue } from "./MinValue";

/** Dimensions */
export interface Dimensions {
    /** Category */
    Category?: Category;
    /** xsd:decimal */
    MaxValue?: number;
    /** MinValue */
    MinValue?: MinValue;
}
