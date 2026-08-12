import { CabinId } from "./CabinId";
import { CompanyIdentity1 } from "./CompanyIdentity1";
import { FlightDetail } from "./FlightDetail";
import { InclusionDetail } from "./InclusionDetail";
import { ExclusionDetail } from "./ExclusionDetail";
import { UnitNumberDetail2 } from "./UnitNumberDetail2";
import { InclusionDetailArea } from "./InclusionDetailArea";
import { ExclusionDetailArea } from "./ExclusionDetailArea";

/**
 * flightInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FlightInfo {
    /** cabinId */
    cabinId?: CabinId;
    /** companyIdentity[] */
    companyIdentity?: Array<CompanyIdentity1>;
    /** flightDetail */
    flightDetail?: FlightDetail;
    /** inclusionDetail[] */
    inclusionDetail?: Array<InclusionDetail>;
    /** exclusionDetail[] */
    exclusionDetail?: Array<ExclusionDetail>;
    /** unitNumberDetail[] */
    unitNumberDetail?: Array<UnitNumberDetail2>;
    /** inclusionDetailArea[] */
    inclusionDetailArea?: Array<InclusionDetailArea>;
    /** exclusionDetailArea[] */
    exclusionDetailArea?: Array<ExclusionDetailArea>;
}
