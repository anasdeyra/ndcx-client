import { SbrUserIdentificationOwn } from "./SbrUserIdentificationOwn";
import { SbrSystemDetails } from "./SbrSystemDetails";
import { SbrPreferences } from "./SbrPreferences";

/**
 * sbrPOSDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SbrPosDetails {
    /** sbrUserIdentificationOwn */
    sbrUserIdentificationOwn?: SbrUserIdentificationOwn;
    /** sbrSystemDetails */
    sbrSystemDetails?: SbrSystemDetails;
    /** sbrPreferences */
    sbrPreferences?: SbrPreferences;
}
