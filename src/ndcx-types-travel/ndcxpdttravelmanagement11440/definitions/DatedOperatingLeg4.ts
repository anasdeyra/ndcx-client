import { CarrierAircraftType4 } from "./CarrierAircraftType4";
import { Dep4 } from "./Dep4";
import { Arrival8 } from "./Arrival8";
import { IataAircraftType4 } from "./IataAircraftType4";

/**
 * DatedOperatingLeg
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface DatedOperatingLeg4 {
    /** ID_Type|xs:token */
    DatedOperatingLegID?: string;
    /** CarrierAircraftType */
    CarrierAircraftType?: CarrierAircraftType4;
    /** IndType|xs:boolean */
    ChangeofGaugeInd?: boolean;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** Dep */
    Dep?: Dep4;
    /** Arrival */
    Arrival?: Arrival8;
    /** IATA_AircraftType */
    IATA_AircraftType?: IataAircraftType4;
    /** xs:duration */
    OnGroundTime?: string;
}
