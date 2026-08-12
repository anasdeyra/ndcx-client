import { Commission } from "./Commission";
import { BaggageAllowance1 } from "./BaggageAllowance1";
import { Desc3 } from "./Desc3";
import { JourneyOverview } from "./JourneyOverview";
import { PtcOfferParameters } from "./PtcOfferParameters";
import { OfferItem1 } from "./OfferItem1";
import { TotalPrice } from "./TotalPrice";

/**
 * Offer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Offer1 {
    /** ID_Type|xs:token */
    OfferID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    ValidatingCarrierCode?: string;
    /** Commission[] */
    Commission?: Array<Commission>;
    /** IndType|xs:boolean */
    RequestedDateInd?: boolean;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURL?: string;
    /** IndType|xs:boolean */
    RedemptionInd?: boolean;
    /** TextType|xs:string */
    MatchAppText?: string;
    /** CodeType|xs:token */
    MatchType?: string;
    /** PercentType|xs:decimal */
    MatchPercent?: number;
    /** xs:dateTime */
    OfferExpirationDateTime?: Date;
    /** xs:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** xs:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** BaggageAllowance[] */
    BaggageAllowance?: Array<BaggageAllowance1>;
    /** ID_Type|xs:token */
    BaggageDisclosureRefID?: Array<string>;
    /** Desc[] */
    Desc?: Array<Desc3>;
    /** ID_Type|xs:token */
    DisclosureRefID?: string;
    /** ID_Type|xs:token */
    PenaltyRefID?: Array<string>;
    /** JourneyOverview */
    JourneyOverview?: JourneyOverview;
    /** PTC_OfferParameters[] */
    PTC_OfferParameters?: Array<PtcOfferParameters>;
    /** OfferItem[] */
    OfferItem?: Array<OfferItem1>;
    /** TotalPrice */
    TotalPrice?: TotalPrice;
}
