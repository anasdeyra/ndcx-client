import { CabinId1 } from "./CabinId1";
import { CompanyIdentity2 } from "./CompanyIdentity2";
import { FlightDetail } from "./FlightDetail";
import { InclusionDetail } from "./InclusionDetail";
import { ExclusionDetail } from "./ExclusionDetail";
import { UnitNumberDetail2 } from "./UnitNumberDetail2";

/**
 * travelFlightInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TravelFlightInfo1 {
    /** cabinId */
    cabinId?: CabinId1;
    /** companyIdentity[] */
    companyIdentity?: Array<CompanyIdentity2>;
    /** flightDetail */
    flightDetail?: FlightDetail;
    /** inclusionDetail[] */
    inclusionDetail?: Array<InclusionDetail>;
    /** exclusionDetail[] */
    exclusionDetail?: Array<ExclusionDetail>;
    /** unitNumberDetail[] */
    unitNumberDetail?: Array<UnitNumberDetail2>;
}
