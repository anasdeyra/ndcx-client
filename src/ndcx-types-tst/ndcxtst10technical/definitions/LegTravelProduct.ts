import { FlightDate1 } from "./FlightDate1";
import { BoardPointDetails1 } from "./BoardPointDetails1";
import { CompanyDetails1 } from "./CompanyDetails1";
import { FlightIdentification1 } from "./FlightIdentification1";

/**
 * legTravelProduct
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface LegTravelProduct {
    /** flightDate */
    flightDate?: FlightDate1;
    /** boardPointDetails */
    boardPointDetails?: BoardPointDetails1;
    /** offpointDetails */
    offpointDetails?: BoardPointDetails1;
    /** companyDetails */
    companyDetails?: CompanyDetails1;
    /** flightIdentification */
    flightIdentification?: FlightIdentification1;
}
