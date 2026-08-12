import { ProviderCode } from "./ProviderCode";
import { ExternalRef } from "./ExternalRef";
import { MethodOfDelivery } from "./MethodOfDelivery";
import { MainPrice } from "./MainPrice";
import { OtherPrices } from "./OtherPrices";
import { ProductDescription } from "./ProductDescription";
import { AdditionnalChargeInformation } from "./AdditionnalChargeInformation";
import { RateCodeInformation } from "./RateCodeInformation";
import { OptionalBooking } from "./OptionalBooking";

/**
 * totalPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TotalPrice {
    /** providerCode */
    providerCode?: ProviderCode;
    /** externalRef */
    externalRef?: ExternalRef;
    /** methodOfDelivery */
    methodOfDelivery?: MethodOfDelivery;
    /** mainPrice */
    mainPrice?: MainPrice;
    /** otherPrices[] */
    otherPrices?: Array<OtherPrices>;
    /** productDescription */
    productDescription?: ProductDescription;
    /** additionnalChargeInformation[] */
    additionnalChargeInformation?: Array<AdditionnalChargeInformation>;
    /** rateCodeInformation */
    rateCodeInformation?: RateCodeInformation;
    /** optionalBooking */
    optionalBooking?: OptionalBooking;
}
