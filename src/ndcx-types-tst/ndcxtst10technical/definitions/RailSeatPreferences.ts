import { ClassDetails } from "./ClassDetails";
import { SeatConfiguration } from "./SeatConfiguration";

/**
 * railSeatPreferences
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface RailSeatPreferences {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    seatRequestFunction?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    smokingIndicator?: string;
    /** classDetails */
    classDetails?: ClassDetails;
    /** seatConfiguration */
    seatConfiguration?: SeatConfiguration;
}
