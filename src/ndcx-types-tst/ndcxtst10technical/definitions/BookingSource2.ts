import { OriginIdentification2 } from "./OriginIdentification2";

/**
 * bookingSource
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BookingSource2 {
    /** originIdentification */
    originIdentification?: OriginIdentification2;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    originator?: string;
}
