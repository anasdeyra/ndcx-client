import { CabinId } from "./CabinId";
import { CompanyIdentity } from "./CompanyIdentity";
import { FlightDetail } from "./FlightDetail";
import { InclusionDetail } from "./InclusionDetail";
import { ExclusionDetail } from "./ExclusionDetail";
import { UnitNumberDetail1 } from "./UnitNumberDetail1";

/**
 * travelFlightInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TravelFlightInfo {
    /** cabinId */
    cabinId?: CabinId;
    /** companyIdentity[] */
    companyIdentity?: Array<CompanyIdentity>;
    /** flightDetail */
    flightDetail?: FlightDetail;
    /** inclusionDetail[] */
    inclusionDetail?: Array<InclusionDetail>;
    /** exclusionDetail[] */
    exclusionDetail?: Array<ExclusionDetail>;
    /** unitNumberDetail[] */
    unitNumberDetail?: Array<UnitNumberDetail1>;
}
