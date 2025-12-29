import React from "react";

//STRINGS//
import CamelCaseToSnakeCaseComponent from "./strings/CamelCaseToSnakeCaseComponent";
import SnakeCaseToCamelCaseComponent from "./strings/SnakeCaseToCamelCaseComponent";
import RemoveDuplicateSpacesAndNormalizesComponent from "./strings/RemoveDuplicateSpacesAndNormalizesComponent";
import ReplaceAllOcurrencesInStringComponent from "./strings/ReplaceAllOcurrencesInStringComponent";
import StringToTitleCaseComponent from "./strings/StringToTitleCaseComponent";
import CountOccurrencesStringComponent from "./strings/CountOccurrencesStringComponent";
import DecodeStringFromBase64Component from "./strings/DecodeStringFromBase64Component";
import EncodeStringToBase64Component from "./strings/EncodeStringToBase64Component";

//ARRAYS//
import RemoveDuplicatesComponent from "./arrays/RemoveDuplicatesComponent";
import CommonElementsComponent from "./arrays/CommonElementsComponent";
import ArrayDifferenceComponent from "./arrays/ArrayDifferenceComponent";
import CountOccurrencesComponent from "./arrays/CountOccurrencesComponent";
import ReturnDuplicatesComponent from "./arrays/ReturnDuplicatesComponent";
import RemoveDuplicatesByKeyInArrayComponent from "./arrays/RemoveDuplicatesByKeyInArrayComponent";
import RemoveFalsyValuesComponent from "./arrays/RemoveFalsyValuesComponent";
import SortArrayByKeyComponent from "./arrays/SortArrayByKeyComponent";
import GroupArrayByKeyComponent from "./arrays/GroupArrayByKeyComponent";
import SplitArrayByKeyValueComponent from "./arrays/SplitArrayByKeyValueComponent";

//DATES//
import IsLeapYearComponent from "./dates/IsLeapYearComponent";
import DifferenceBetweenDatesComponent from "./dates/DifferenceBetweenDatesComponent";
import WeekNumberComponent from "./dates/WeekNumberComponent";
import AddToDateComponent from "./dates/AddToDateComponent";
import IsSameDayComponent from "./dates/IsSameDayComponent";
import DaysInMonthComponent from "./dates/DaysInMonthComponent";
import SubtractDaysComponent from "./dates/SubtractDaysComponent";
import ConvertToRelativeTimeComponent from "./dates/ConvertToRelativeTimeComponent";
import FirstDayOfMonthComponent from "./dates/FirstDayOfMonthComponent";
import LastDayOfMonthComponent from "./dates/LastDayOfMonthComponent";
import IsWeekendComponent from "./dates/IsWeekendComponent";
import IsValidDateStringComponent from "./dates/IsValidDateStringComponent";
import IsValidISODateStringComponent from "./dates/IsValidISODateStringComponent";
import FormatDateComponent from "./dates/FormatDateComponent";

//FILES//
import BlobToFileComponent from "./files/BlobToFileComponent";
import FileToBlobComponent from "./files/FileToBlobComponent";
import UrlToFileComponent from "./files/UrlToFileComponent";

//OBJECTS//
import CountKeysInObjectComponent from "./objects/CountKeysInObjectComponent";
import IsObjectEmptyComponent from "./objects/IsObjectEmptyComponent";
import RemovePropertiesFromObjectComponent from "./objects/RemovePropertiesFromObjectComponent";
import FreezeObjectComponent from "./objects/FreezeObjectComponent";
import HasObjectKeysComponent from "./objects/HasObjectKeysComponent";
import ObjectWithSpecifiedKeysComponent from "./objects/ObjectWithSpecifiedKeysComponent";
import MergeTwoObjectsComponent from "./objects/MergeTwoObjectsComponent";
import RenameKeysOfObjectComponent from "./objects/RenameKeysOfObjectComponent";
import CleanObjectComponent from "./objects/CleanObjectComponent";
import DeepCopyObjectComponent from "./objects/DeepCopyObjectComponent";
import GroupByKeyObjectsComponent from "./objects/GroupByKeyObjectsComponent";
import NestedValueComponent from "./objects/NestedValueComponent";
import NestedKeysComponent from "./objects/NestedKeysComponent";
import DeepCompareKeysIntersectionComponent from "./objects/DeepCompareKeysIntersectionComponent";
import DeepCompareKeysSymmetricDifferenceComponent from "./objects/DeepCompareKeysSymmetricDifferenceComponent";
import DeepCompareKeysIsSupersetOfComponent from "./objects/DeepCompareKeysIsSupersetOfComponent";
import DeepCompareKeysIsSubsetOfComponent from "./objects/DeepCompareKeysIsSubsetOfComponent";
import DeepCompareKeysDifferenceComponent from "./objects/DeepCompareKeysDifferenceComponent";
import DeepCompareComponent from "./objects/DeepCompareComponent";

//GENERAL UTILITIES//
import IsIBANComponent from "./general_utilities/IsIBANComponent";
import IsPhoneNumberPTComponent from "./general_utilities/IsPhoneNumberPTComponent";
import IsTINComponent from "./general_utilities/IsTINComponent";
import IsCAEComponent from "./general_utilities/IsCAEComponent";
import IsValidEmailComponent from "./general_utilities/IsValidEmailComponent";
import RetryComponent from "./general_utilities/RetryComponent";
import SleepComponent from "./general_utilities/SleepComponent";

//URLS//
import IsSecureUrlComponent from "./urls/IsSecureUrlComponent";
import ParseURLToObjectComponent from "./urls/ParseURLToObjectComponent";
import SerializeObjectToQueryComponent from "./urls/SerializeObjectToQueryComponent";
import RemoveQueryParamComponent from "./urls/RemoveQueryParamComponent";
import AddQueryParamComponent from "./urls/AddQueryParamComponent";
import ConvertToUrlFriendlyComponent from "./urls/ConvertToUrlFriendlyComponent";
import ParentPathnameComponent from "./urls/ParentPathnameComponent";
import PathSegmentsComponent from "./urls/PathSegmentsComponent";

interface FunctionLoaderProps {
  selectedFunctionName: string;
}

const FunctionLoader: React.FC<FunctionLoaderProps> = ({
  selectedFunctionName,
}) => {
  switch (selectedFunctionName) {
    //STRINGS//
    case "camelCaseToSnakeCase":
      return <CamelCaseToSnakeCaseComponent />;
    case "snakeCaseToCamelCase":
      return <SnakeCaseToCamelCaseComponent />;
    case "removeDuplicateSpacesAndNormalizes":
      return <RemoveDuplicateSpacesAndNormalizesComponent />;
    case "replaceAllOcurrencesInString":
      return <ReplaceAllOcurrencesInStringComponent />;
    case "stringToTitleCase":
      return <StringToTitleCaseComponent />;
    case "countOccurrencesString":
      return <CountOccurrencesStringComponent />;
    case "decodeStringFromBase64":
      return <DecodeStringFromBase64Component />;
    case "encodeStringToBase64":
      return <EncodeStringToBase64Component />;

    //ARRAYS//
    case "removeDuplicates":
      return <RemoveDuplicatesComponent />;
    case "commonElements":
      return <CommonElementsComponent />;
    case "countOccurrences":
      return <CountOccurrencesComponent />;
    case "arrayDifference":
      return <ArrayDifferenceComponent />;
    case "groupArrayByKey":
      return <GroupArrayByKeyComponent />;
    case "removeDuplicatesByKeyInArray":
      return <RemoveDuplicatesByKeyInArrayComponent />;
    case "removeFalsyValues":
      return <RemoveFalsyValuesComponent />;
    case "returnDuplicates":
      return <ReturnDuplicatesComponent />;
    case "sortArrayByKey":
      return <SortArrayByKeyComponent />;
    case "splitArrayByKeyValue":
      return <SplitArrayByKeyValueComponent />;

    //DATES//
    case "isLeapYear":
      return <IsLeapYearComponent />;
    case "differenceBetweenDates":
      return <DifferenceBetweenDatesComponent />;
    case "weekNumber":
      return <WeekNumberComponent />;
    case "addToDate":
      return <AddToDateComponent />;
    case "isSameDay":
      return <IsSameDayComponent />;
    case "daysInMonth":
      return <DaysInMonthComponent />;
    case "subtractDays":
      return <SubtractDaysComponent />;
    case "convertToRelativeTime":
      return <ConvertToRelativeTimeComponent />;
    case "firstDayOfMonth":
      return <FirstDayOfMonthComponent />;
    case "lastDayOfMonth":
      return <LastDayOfMonthComponent />;
    case "isWeekend":
      return <IsWeekendComponent />;
    case "isValidDateString":
      return <IsValidDateStringComponent />;
    case "isValidISODateString":
      return <IsValidISODateStringComponent />;
    case "formatDate":
      return <FormatDateComponent />;

    //FILES//
    case "blobToFile":
      return <BlobToFileComponent />;
    case "fileToBlob":
      return <FileToBlobComponent />;
    case "urlToFile":
      return <UrlToFileComponent />;

    //OBJECTS//
    case "countKeysInObject":
      return <CountKeysInObjectComponent />;
    case "isObjectEmpty":
      return <IsObjectEmptyComponent />;
    case "removePropertiesFromObject":
      return <RemovePropertiesFromObjectComponent />;
    case "freezeObject":
      return <FreezeObjectComponent />;
    case "hasObjectKeys":
      return <HasObjectKeysComponent />;
    case "objectWithSpecifiedKeys":
      return <ObjectWithSpecifiedKeysComponent />;
    case "mergeTwoObjects":
      return <MergeTwoObjectsComponent />;
    case "renameKeysOfObject":
      return <RenameKeysOfObjectComponent />;
    case "cleanObject":
      return <CleanObjectComponent />;
    case "deepCopyObject":
      return <DeepCopyObjectComponent />;
    case "groupByKeyObjects":
      return <GroupByKeyObjectsComponent />;
    case "nestedValue":
      return <NestedValueComponent />;
    case "nestedKeys":
      return <NestedKeysComponent />;
    case "deepCompareKeysIntersection":
      return <DeepCompareKeysIntersectionComponent />;
    case "deepCompareKeysSymmetricDifference":
      return <DeepCompareKeysSymmetricDifferenceComponent />;
    case "deepCompareKeysIsSupersetOf":
      return <DeepCompareKeysIsSupersetOfComponent />;
    case "deepCompareKeysIsSubsetOf":
      return <DeepCompareKeysIsSubsetOfComponent />;
    case "deepCompareKeysDifference":
      return <DeepCompareKeysDifferenceComponent />;
    case "deepCompare":
      return <DeepCompareComponent />;

    //GENERAL UTILITIES//
    case "isIBAN":
      return <IsIBANComponent />;
    case "isPhoneNumberPT":
      return <IsPhoneNumberPTComponent />;
    case "isTIN":
      return <IsTINComponent />;
    case "isCAE":
      return <IsCAEComponent />;
    case "isValidEmail":
      return <IsValidEmailComponent />;
    case "retry":
      return <RetryComponent />;
    case "sleep":
      return <SleepComponent />;

    //URLS//
    case "isSecureUrl":
      return <IsSecureUrlComponent />;
    case "parseURLToObject":
      return <ParseURLToObjectComponent />;
    case "serializeObjectToQuery":
      return <SerializeObjectToQueryComponent />;
    case "removeQueryParam":
      return <RemoveQueryParamComponent />;
    case "addQueryParam":
      return <AddQueryParamComponent />;
    case "convertToUrlFriendly":
      return <ConvertToUrlFriendlyComponent />;
    case "parentPathname":
      return <ParentPathnameComponent />;
    case "pathSegments":
      return <PathSegmentsComponent />;
  }
};

export default FunctionLoader;
