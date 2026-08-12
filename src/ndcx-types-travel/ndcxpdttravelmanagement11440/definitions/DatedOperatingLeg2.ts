import { CarrierAircraftType2 } from "./CarrierAircraftType2";
import { Dep2 } from "./Dep2";
import { Arrival6 } from "./Arrival6";
import { IataAircraftType2 } from "./IataAircraftType2";

/**
 * DatedOperatingLeg
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface DatedOperatingLeg2 {
    /** ID_Type|xs:token */
    DatedOperatingLegID?: string;
    /** CarrierAircraftType */
    CarrierAircraftType?: CarrierAircraftType2;
    /** IndType|xs:boolean */
    ChangeofGaugeInd?: boolean;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** Dep */
    Dep?: Dep2;
    /** Arrival */
    Arrival?: Arrival6;
    /** IATA_AircraftType */
    IATA_AircraftType?: IataAircraftType2;
    /** TimeType|xs:time */
    OnGroundTime?: string;
}
