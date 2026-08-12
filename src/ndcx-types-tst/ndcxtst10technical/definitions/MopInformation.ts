import { FopInformation } from "./FopInformation";
import { Dummy1 } from "./Dummy1";
import { CreditCardData } from "./CreditCardData";

/**
 * mopInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MopInformation {
    /** fopInformation */
    fopInformation?: FopInformation;
    /** dummy */
    dummy?: Dummy1;
    /** creditCardData */
    creditCardData?: CreditCardData;
}
