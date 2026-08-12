import { ItineraryDateTimeInfo } from "./ItineraryDateTimeInfo";
import { BoardPortDetails } from "./BoardPortDetails";

/**
 * sailingDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SailingDetails {
    /** itineraryDateTimeInfo */
    itineraryDateTimeInfo?: ItineraryDateTimeInfo;
    /** boardPortDetails[] */
    boardPortDetails?: Array<BoardPortDetails>;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    lineNumber?: string;
}
