import { Indicators } from "./Indicators";
import { Status2 } from "./Status2";
import { Departure } from "./Departure";
import { Arrival1 } from "./Arrival1";
import { MarketingCarrier1 } from "./MarketingCarrier1";
import { OperatingCarrier } from "./OperatingCarrier";
import { Equipment } from "./Equipment";
import { CabinType2 } from "./CabinType2";
import { ClassOfService } from "./ClassOfService";
import { Details2 } from "./Details2";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Flight2 {
    /** xsd:token */
    SegmentKey?: string;
    /** Indicators */
    Indicators?: Indicators;
    /** Status */
    Status?: Status2;
    /** Departure */
    Departure?: Departure;
    /** Arrival */
    Arrival?: Arrival1;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier1;
    /** OperatingCarrier */
    OperatingCarrier?: OperatingCarrier;
    /** Equipment */
    Equipment?: Equipment;
    /** CabinType */
    CabinType?: CabinType2;
    /** ClassOfService */
    ClassOfService?: ClassOfService;
    /** Details */
    Details?: Details2;
}
