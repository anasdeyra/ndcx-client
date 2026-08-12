import { Ref1 } from "./Ref1";
import { Description } from "./Description";
import { FreqTraveller } from "./FreqTraveller";
import { Amount } from "./Amount";
import { Fare1 } from "./Fare1";
import { Attribute1 } from "./Attribute1";

/** psgInfo */
export interface PsgInfo {
    /** ref */
    ref?: Ref1;
    /** description */
    description?: Description;
    /** freqTraveller */
    freqTraveller?: FreqTraveller;
    /** amount */
    amount?: Amount;
    /** fare */
    fare?: Fare1;
    /** attribute[] */
    attribute?: Array<Attribute1>;
}
