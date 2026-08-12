import { OfferValidDates } from "./OfferValidDates";
import { Provider } from "./Provider";
import { Location1 } from "./Location1";

/**
 * ServiceFulfillment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ServiceFulfillment {
    /** OfferValidDates */
    OfferValidDates?: OfferValidDates;
    /** Provider */
    Provider?: Provider;
    /** Location */
    Location?: Location1;
}
