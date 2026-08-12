import { TotalJourney } from "./TotalJourney";
import { Flight2 } from "./Flight2";

/**
 * OriginDestination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OriginDestination {
    /** xsd:token */
    OriginDestinationKey?: string;
    /** TotalJourney */
    TotalJourney?: TotalJourney;
    /** Flight[] */
    Flight?: Array<Flight2>;
}
