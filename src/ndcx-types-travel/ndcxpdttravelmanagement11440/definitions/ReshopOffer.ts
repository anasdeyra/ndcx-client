import { BaggageAllowance3 } from "./BaggageAllowance3";
import { Desc5 } from "./Desc5";
import { JourneyOverview1 } from "./JourneyOverview1";
import { PtcOfferParameters1 } from "./PtcOfferParameters1";
import { TotalPrice4 } from "./TotalPrice4";
import { AddOfferItem } from "./AddOfferItem";
import { DeleteOrderItem2 } from "./DeleteOrderItem2";
import { NameChangeOfferItem } from "./NameChangeOfferItem";

/**
 * ReshopOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ReshopOffer {
    /** ID_Type|xs:token */
    OfferID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OfferStatusCodeType|OfferStatusContentType */
    OfferStatus?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    ValidatingCarrierCode?: string;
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
    /** DateTimeType|xs:dateTime */
    OfferExpirationDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** BaggageAllowance[] */
    BaggageAllowance?: Array<BaggageAllowance3>;
    /** ID_Type|xs:token */
    BaggageDisclosureRefID?: Array<string>;
    /** Desc[] */
    Desc?: Array<Desc5>;
    /** ID_Type|xs:token */
    DisclosureRefID?: string;
    /** ID_Type|xs:token */
    PenaltyRefID?: Array<string>;
    /** JourneyOverview */
    JourneyOverview?: JourneyOverview1;
    /** PTC_OfferParameters[] */
    PTC_OfferParameters?: Array<PtcOfferParameters1>;
    /** TotalPrice */
    TotalPrice?: TotalPrice4;
    /** AddOfferItem[] */
    AddOfferItem?: Array<AddOfferItem>;
    /** DeleteOrderItem[] */
    DeleteOrderItem?: Array<DeleteOrderItem2>;
    /** NameChangeOfferItem */
    NameChangeOfferItem?: NameChangeOfferItem;
}
