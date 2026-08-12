import { Countries1 } from "./Countries1";
import { Entities1 } from "./Entities1";
import { Territories1 } from "./Territories1";
import { TaxCodes } from "./TaxCodes";

/** Named */
export interface Named {
    /** Countries */
    Countries?: Countries1;
    /** Entities */
    Entities?: Entities1;
    /** Territories */
    Territories?: Territories1;
    /** TaxCodes */
    TaxCodes?: TaxCodes;
}
