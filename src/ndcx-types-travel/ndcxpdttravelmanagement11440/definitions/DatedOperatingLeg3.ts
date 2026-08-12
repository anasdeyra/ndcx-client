import { CarrierAircraftType3 } from "./CarrierAircraftType3";
import { Dep3 } from "./Dep3";
import { Arrival7 } from "./Arrival7";
import { IataAircraftType3 } from "./IataAircraftType3";

/**
 * DatedOperatingLeg
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface DatedOperatingLeg3 {
    /** ID_Type|xs:token */
    DatedOperatingLegID?: string;
    /** CarrierAircraftType */
    CarrierAircraftType?: CarrierAircraftType3;
    /** IndType|xs:boolean */
    ChangeofGaugeInd?: boolean;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** Dep */
    Dep?: Dep3;
    /** Arrival */
    Arrival?: Arrival7;
    /** IATA_AircraftType */
    IATA_AircraftType?: IataAircraftType3;
    /** TimeType|xs:time */
    OnGroundTime?: string;
}
