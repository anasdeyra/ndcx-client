import { CarrierAircraftType } from "./CarrierAircraftType";
import { Dep } from "./Dep";
import { Arrival } from "./Arrival";
import { IataAircraftType } from "./IataAircraftType";

/**
 * DatedOperatingLeg
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DatedOperatingLeg {
    /** ID_Type|xsd:token */
    DatedOperatingLegID?: string;
    /** CarrierAircraftType */
    CarrierAircraftType?: CarrierAircraftType;
    /** IndType|xs:boolean */
    ChangeofGaugeInd?: boolean;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** Dep */
    Dep?: Dep;
    /** Arrival */
    Arrival?: Arrival;
    /** IATA_AircraftType */
    IATA_AircraftType?: IataAircraftType;
    /** xs:duration */
    OnGroundTime?: string;
}
