import { CarrierAircraftType1 } from "./CarrierAircraftType1";
import { Dep1 } from "./Dep1";
import { Arrival4 } from "./Arrival4";
import { IataAircraftType1 } from "./IataAircraftType1";

/**
 * DatedOperatingLeg
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface DatedOperatingLeg1 {
    /** ID_Type|xs:token */
    DatedOperatingLegID?: string;
    /** CarrierAircraftType */
    CarrierAircraftType?: CarrierAircraftType1;
    /** IndType|xs:boolean */
    ChangeofGaugeInd?: boolean;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** Dep */
    Dep?: Dep1;
    /** Arrival */
    Arrival?: Arrival4;
    /** IATA_AircraftType */
    IATA_AircraftType?: IataAircraftType1;
    /** xs:duration */
    OnGroundTime?: string;
}
