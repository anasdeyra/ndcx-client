import { FlightDate } from "./FlightDate";
import { BoardPointDetails } from "./BoardPointDetails";
import { CompanyDetails } from "./CompanyDetails";
import { FlightIdentification } from "./FlightIdentification";
import { FlightTypeDetails } from "./FlightTypeDetails";

/**
 * travelResponseDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TravelResponseDetails {
    /** flightDate */
    flightDate?: FlightDate;
    /** boardPointDetails */
    boardPointDetails?: BoardPointDetails;
    /** offpointDetails */
    offpointDetails?: BoardPointDetails;
    /** companyDetails */
    companyDetails?: CompanyDetails;
    /** flightIdentification */
    flightIdentification?: FlightIdentification;
    /** flightTypeDetails */
    flightTypeDetails?: FlightTypeDetails;
}
