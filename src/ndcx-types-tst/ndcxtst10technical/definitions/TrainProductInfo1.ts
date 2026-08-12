import { TrainDetails } from "./TrainDetails";

/**
 * trainProductInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TrainProductInfo1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    railCompany?: string;
    /** trainDetails */
    trainDetails?: TrainDetails;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
}
