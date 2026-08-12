import { CompanyIdentification6 } from "./CompanyIdentification6";
import { FlightDetails3 } from "./FlightDetails3";

/**
 * airlineCodeOrFlightNumber
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QDQLRQ_11_1_1A`
 */
export interface AirlineCodeOrFlightNumber {
    /** companyIdentification */
    companyIdentification?: CompanyIdentification6;
    /** flightDetails[] */
    flightDetails?: Array<FlightDetails3>;
}
