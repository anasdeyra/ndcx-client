import { Parameters4 } from "./Parameters4";
import { TimeLimits2 } from "./TimeLimits2";
import { TotalPrice2 } from "./TotalPrice2";
import { Penalty2 } from "./Penalty2";
import { Match1 } from "./Match1";
import { AltBaggageOffer } from "./AltBaggageOffer";
import { AltOtherOffer } from "./AltOtherOffer";
import { AltPricedFlightOffer } from "./AltPricedFlightOffer";
import { AltSeatOffer } from "./AltSeatOffer";

/**
 * AlternateOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AlternateOffer {
    /** Parameters */
    Parameters?: Parameters4;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    ValidatingCarrier?: string;
    /** TimeLimits */
    TimeLimits?: TimeLimits2;
    /** TotalPrice */
    TotalPrice?: TotalPrice2;
    /** xs:token */
    DescriptionReferences?: string;
    /** xs:token */
    DisclosureRef?: string;
    /** xs:token */
    BagDisclosureRefs?: Array<string>;
    /** Penalty */
    Penalty?: Penalty2;
    /** Match */
    Match?: Match1;
    /** AltBaggageOffer */
    AltBaggageOffer?: AltBaggageOffer;
    /** AltOtherOffer */
    AltOtherOffer?: AltOtherOffer;
    /** AltPricedFlightOffer */
    AltPricedFlightOffer?: AltPricedFlightOffer;
    /** AltSeatOffer */
    AltSeatOffer?: AltSeatOffer;
}
