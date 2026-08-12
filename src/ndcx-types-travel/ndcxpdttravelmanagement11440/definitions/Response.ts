import { Commission } from "./Commission";
import { DataLists1 } from "./DataLists1";
import { OtherOffers } from "./OtherOffers";
import { Payments } from "./Payments";
import { PricedOffer1 } from "./PricedOffer1";
import { Promotions } from "./Promotions";
import { ResponseParameters1 } from "./ResponseParameters1";
import { ShoppingResponse } from "./ShoppingResponse";
import { Warning } from "./Warning";

/**
 * Response
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Response {
    /** Commission */
    Commission?: Commission;
    /** DataLists */
    DataLists?: DataLists1;
    /** FltPriceResMetadataType */
    Metadata?: string;
    /** OtherOffers */
    OtherOffers?: OtherOffers;
    /** Payments[] */
    Payments?: Array<Payments>;
    /** PricedOffer */
    PricedOffer?: PricedOffer1;
    /** ProcessingResultType */
    Processing?: string;
    /** Promotions */
    Promotions?: Promotions;
    /** ResponseParameters */
    ResponseParameters?: ResponseParameters1;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse;
    /** Warning[] */
    Warning?: Array<Warning>;
}
