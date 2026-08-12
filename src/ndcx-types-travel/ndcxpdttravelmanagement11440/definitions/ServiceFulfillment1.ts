import { OfferValidDates3 } from "./OfferValidDates3";
import { Provider1 } from "./Provider1";
import { Location6 } from "./Location6";

/**
 * ServiceFulfillment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ServiceFulfillment1 {
    /** OfferValidDates */
    OfferValidDates?: OfferValidDates3;
    /** Provider */
    Provider?: Provider1;
    /** Location */
    Location?: Location6;
}
