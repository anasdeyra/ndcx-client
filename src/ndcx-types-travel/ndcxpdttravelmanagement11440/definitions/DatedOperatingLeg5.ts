import { CarrierAircraftType5 } from "./CarrierAircraftType5";
import { Dep5 } from "./Dep5";
import { Arrival9 } from "./Arrival9";
import { IataAircraftType5 } from "./IataAircraftType5";

/**
 * DatedOperatingLeg
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface DatedOperatingLeg5 {
    /** ID_Type|xs:token */
    DatedOperatingLegID?: string;
    /** CarrierAircraftType */
    CarrierAircraftType?: CarrierAircraftType5;
    /** IndType|xs:boolean */
    ChangeofGaugeInd?: boolean;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** Dep */
    Dep?: Dep5;
    /** Arrival */
    Arrival?: Arrival9;
    /** IATA_AircraftType */
    IATA_AircraftType?: IataAircraftType5;
    /** xs:duration */
    OnGroundTime?: string;
}
