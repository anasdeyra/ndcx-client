import { CollectionPointTax3 } from "./CollectionPointTax3";
import { Country7 } from "./Country7";
import { CountrySubDivision4 } from "./CountrySubDivision4";
import { CurConversion3 } from "./CurConversion3";

/**
 * Tax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Tax9 {
    /** xs:decimal */
    Amount?: number;
    /** TaxCodeType|TaxCodeContentType */
    TaxCode?: string;
    /** TaxTypeCodeType|TaxTypeContentType */
    TaxTypeCode?: string;
    /** TaxQualifierCodeType|xs:token */
    QualifierCode?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** xs:decimal */
    FiledAmount?: number;
    /** TaxCodeType|TaxCodeContentType */
    FiledTaxCode?: string;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
    /** IndType|xs:boolean */
    RefundInd?: boolean;
    /** CodeType|xs:token */
    AppTypeCode?: string;
    /** TaxCodeType|TaxCodeContentType */
    AdditionalTaxCode?: string;
    /** TaxCodeType|TaxCodeContentType */
    AdditionalFiledTaxCode?: string;
    /** CollectionPointTax[] */
    CollectionPointTax?: Array<CollectionPointTax3>;
    /** Country */
    Country?: Country7;
    /** CountrySub-Division */
    "CountrySub-Division"?: CountrySubDivision4;
    /** CurConversion */
    CurConversion?: CurConversion3;
}
