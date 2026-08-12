import { FopInformation } from "./FopInformation";
import { Dummy1 } from "./Dummy1";
import { CreditCardDetailedData } from "./CreditCardDetailedData";

/**
 * mopDetailedData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MopDetailedData {
    /** fopInformation */
    fopInformation?: FopInformation;
    /** dummy */
    dummy?: Dummy1;
    /** creditCardDetailedData */
    creditCardDetailedData?: CreditCardDetailedData;
}
