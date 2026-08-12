import { FormatedTour } from "./FormatedTour";
import { NetRemit } from "./NetRemit";
import { FreeFormatTour } from "./FreeFormatTour";

/**
 * tourCode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface TourCode {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** formatedTour */
    formatedTour?: FormatedTour;
    /** netRemit */
    netRemit?: NetRemit;
    /** freeFormatTour */
    freeFormatTour?: FreeFormatTour;
}
