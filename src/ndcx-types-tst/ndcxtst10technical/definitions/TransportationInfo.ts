import { FlightDate2 } from "./FlightDate2";
import { CompanyDetails2 } from "./CompanyDetails2";
import { FlightIdentification2 } from "./FlightIdentification2";
import { FlightTypeDetails2 } from "./FlightTypeDetails2";

/**
 * transportationInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TransportationInfo {
    /** flightDate */
    flightDate?: FlightDate2;
    /** companyDetails */
    companyDetails?: CompanyDetails2;
    /** flightIdentification */
    flightIdentification?: FlightIdentification2;
    /** flightTypeDetails */
    flightTypeDetails?: FlightTypeDetails2;
}
