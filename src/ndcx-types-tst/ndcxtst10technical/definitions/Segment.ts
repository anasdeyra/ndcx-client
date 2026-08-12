import { FlightDate3 } from "./FlightDate3";
import { BoardPointDetails3 } from "./BoardPointDetails3";
import { CompanyDetails3 } from "./CompanyDetails3";
import { FlightIdentification3 } from "./FlightIdentification3";

/**
 * segment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QDQLRR_11_1_1A`
 */
export interface Segment {
    /** flightDate */
    flightDate?: FlightDate3;
    /** boardPointDetails */
    boardPointDetails?: BoardPointDetails3;
    /** offpointDetails */
    offpointDetails?: BoardPointDetails3;
    /** companyDetails */
    companyDetails?: CompanyDetails3;
    /** flightIdentification */
    flightIdentification?: FlightIdentification3;
}
