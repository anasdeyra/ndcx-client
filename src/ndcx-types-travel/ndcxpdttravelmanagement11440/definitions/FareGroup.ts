import { Fare } from "./Fare";
import { FareBasisCode1 } from "./FareBasisCode1";

/** FareGroup */
export interface FareGroup {
    /** Fare */
    Fare?: Fare;
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode1;
}
