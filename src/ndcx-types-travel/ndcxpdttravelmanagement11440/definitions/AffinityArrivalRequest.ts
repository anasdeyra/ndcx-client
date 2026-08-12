import { Country7 } from "./Country7";
import { CountrySubDivision4 } from "./CountrySubDivision4";
import { Station3 } from "./Station3";

/**
 * AffinityArrivalRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface AffinityArrivalRequest {
    /** DateType|xs:date */
    Date?: Date;
    /** TimeType|xs:time */
    Time?: string;
    /** xs:decimal */
    ProximityDistanceMeasure?: number;
    /** Country */
    Country?: Country7;
    /** CountrySub-Division */
    "CountrySub-Division"?: CountrySubDivision4;
    /** Station */
    Station?: Station3;
}
