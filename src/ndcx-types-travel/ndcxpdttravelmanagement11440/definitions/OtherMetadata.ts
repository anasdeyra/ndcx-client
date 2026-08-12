import { ZoneMetadatas } from "./ZoneMetadatas";
import { StateProvMetadatas } from "./StateProvMetadatas";
import { RuleMetadatas } from "./RuleMetadatas";
import { PriceMetadatas } from "./PriceMetadatas";
import { PaymentFormMetadatas } from "./PaymentFormMetadatas";
import { PaymentCardMetadatas } from "./PaymentCardMetadatas";
import { LanguageMetadatas } from "./LanguageMetadatas";
import { EquivalentIdMetadatas } from "./EquivalentIdMetadatas";
import { DescriptionMetadatas } from "./DescriptionMetadatas";
import { CurrencyMetadatas } from "./CurrencyMetadatas";
import { CountryMetadatas } from "./CountryMetadatas";
import { ContentMetadatas } from "./ContentMetadatas";
import { CodesetMetadatas } from "./CodesetMetadatas";
import { CityMetadatas } from "./CityMetadatas";
import { AirportMetadatas } from "./AirportMetadatas";
import { AircraftMetadatas } from "./AircraftMetadatas";
import { AddressMetadatas } from "./AddressMetadatas";

/**
 * OtherMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OtherMetadata {
    /** ZoneMetadatas */
    ZoneMetadatas?: ZoneMetadatas;
    /** StateProvMetadatas */
    StateProvMetadatas?: StateProvMetadatas;
    /** RuleMetadatas */
    RuleMetadatas?: RuleMetadatas;
    /** PriceMetadatas */
    PriceMetadatas?: PriceMetadatas;
    /** PaymentFormMetadatas */
    PaymentFormMetadatas?: PaymentFormMetadatas;
    /** PaymentCardMetadatas */
    PaymentCardMetadatas?: PaymentCardMetadatas;
    /** LanguageMetadatas */
    LanguageMetadatas?: LanguageMetadatas;
    /** EquivalentID_Metadatas */
    EquivalentID_Metadatas?: EquivalentIdMetadatas;
    /** DescriptionMetadatas */
    DescriptionMetadatas?: DescriptionMetadatas;
    /** CurrencyMetadatas */
    CurrencyMetadatas?: CurrencyMetadatas;
    /** CountryMetadatas */
    CountryMetadatas?: CountryMetadatas;
    /** ContentMetadatas */
    ContentMetadatas?: ContentMetadatas;
    /** CodesetMetadatas */
    CodesetMetadatas?: CodesetMetadatas;
    /** CityMetadatas */
    CityMetadatas?: CityMetadatas;
    /** AirportMetadatas */
    AirportMetadatas?: AirportMetadatas;
    /** AircraftMetadatas */
    AircraftMetadatas?: AircraftMetadatas;
    /** AddressMetadatas */
    AddressMetadatas?: AddressMetadatas;
}
