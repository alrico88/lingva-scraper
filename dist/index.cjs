Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
let ofetch = require("ofetch");
let user_agents = require("user-agents");
user_agents = __toESM(user_agents, 1);
// src/utils/languages.ts
const languages = {
	auto: "Detect",
	af: "Afrikaans",
	sq: "Albanian",
	am: "Amharic",
	ar: "Arabic",
	hy: "Armenian",
	as: "Assamese",
	ay: "Aymara",
	az: "Azerbaijani",
	bm: "Bambara",
	eu: "Basque",
	be: "Belarusian",
	bn: "Bengali",
	bho: "Bhojpuri",
	bs: "Bosnian",
	bg: "Bulgarian",
	ca: "Catalan",
	ceb: "Cebuano",
	ny: "Chichewa",
	zh: "Chinese",
	zh_HANT: "Chinese (Traditional)",
	co: "Corsican",
	hr: "Croatian",
	cs: "Czech",
	da: "Danish",
	dv: "Dhivehi",
	doi: "Dogri",
	nl: "Dutch",
	en: "English",
	eo: "Esperanto",
	et: "Estonian",
	ee: "Ewe",
	tl: "Filipino",
	fi: "Finnish",
	fr: "French",
	fy: "Frisian",
	gl: "Galician",
	ka: "Georgian",
	de: "German",
	el: "Greek",
	gn: "Guarani",
	gu: "Gujarati",
	ht: "Haitian Creole",
	ha: "Hausa",
	haw: "Hawaiian",
	iw: "Hebrew",
	hi: "Hindi",
	hmn: "Hmong",
	hu: "Hungarian",
	is: "Icelandic",
	ig: "Igbo",
	ilo: "Ilocano",
	id: "Indonesian",
	ga: "Irish",
	it: "Italian",
	ja: "Japanese",
	jw: "Javanese",
	kn: "Kannada",
	kk: "Kazakh",
	km: "Khmer",
	rw: "Kinyarwanda",
	gom: "Konkani",
	ko: "Korean",
	kri: "Krio",
	ku: "Kurdish (Kurmanji)",
	ckb: "Kurdish (Sorani)",
	ky: "Kyrgyz",
	lo: "Lao",
	la: "Latin",
	lv: "Latvian",
	ln: "Lingala",
	lt: "Lithuanian",
	lg: "Luganda",
	lb: "Luxembourgish",
	mk: "Macedonian",
	mai: "Maithili",
	mg: "Malagasy",
	ms: "Malay",
	ml: "Malayalam",
	mt: "Maltese",
	mi: "Maori",
	mr: "Marathi",
	"mni-Mtei": "Meiteilon (Manipuri)",
	lus: "Mizo",
	mn: "Mongolian",
	my: "Myanmar (Burmese)",
	ne: "Nepali",
	no: "Norwegian",
	or: "Odia (Oriya)",
	om: "Oromo",
	ps: "Pashto",
	fa: "Persian",
	pl: "Polish",
	pt: "Portuguese",
	pa: "Punjabi",
	qu: "Quechua",
	ro: "Romanian",
	ru: "Russian",
	sm: "Samoan",
	sa: "Sanskrit",
	gd: "Scots Gaelic",
	nso: "Sepedi",
	sr: "Serbian",
	st: "Sesotho",
	sn: "Shona",
	sd: "Sindhi",
	si: "Sinhala",
	sk: "Slovak",
	sl: "Slovenian",
	so: "Somali",
	es: "Spanish",
	su: "Sundanese",
	sw: "Swahili",
	sv: "Swedish",
	tg: "Tajik",
	ta: "Tamil",
	tt: "Tatar",
	te: "Telugu",
	th: "Thai",
	ti: "Tigrinya",
	ts: "Tsonga",
	tr: "Turkish",
	tk: "Turkmen",
	ak: "Twi",
	uk: "Ukrainian",
	ur: "Urdu",
	ug: "Uyghur",
	uz: "Uzbek",
	vi: "Vietnamese",
	cy: "Welsh",
	xh: "Xhosa",
	yi: "Yiddish",
	yo: "Yoruba",
	zu: "Zulu"
};
const exceptions = {
	source: { zh_HANT: "zh" },
	target: { auto: "en" }
};
const mappings = {
	request: {
		zh: "zh-CN",
		zh_HANT: "zh-TW"
	},
	response: {
		"zh-CN": "zh",
		"zh-TW": "zh"
	}
};
// src/utils/language.ts
const LanguageType = {
	SOURCE: "source",
	TARGET: "target"
};
const isKeyOf = (obj) => (key) => Object.hasOwn(obj, key);
/**
* Checks if the given code is a valid language code and infers its type correctly
* @param code - The hypothetical code to check
* @param [langType] - The type of language to check on
* @returns A boolean showing whether the code is valid or not
*/
const isValidCode = (code, langType) => !!code && isKeyOf(languageList[langType ?? "all"])(code);
/**
* Changes invalid languages for a certain language type with the proper replacement
* @param langType - The type of language to check on
* @param langCode - A *Lingva* language code
* @returns A proper *Lingva* code for that language type
*/
const replaceExceptedCode = (langType, langCode) => {
	const langExceptions = exceptions[langType];
	return isKeyOf(langExceptions)(langCode) ? langExceptions[langCode] : langCode;
};
/**
* Maps a *Lingva* language code to a *Google* one
* @param langCode - A *Lingva* language code
* @returns The proper *Google* code for that language
*/
const mapGoogleCode = (langCode) => {
	const reqMappings = mappings["request"];
	return isKeyOf(reqMappings)(langCode) ? reqMappings[langCode] : langCode;
};
/**
* Maps a *Google* language code to a *Lingva* one
* @param langCode - A *Google* language code
* @returns The proper *Lingva* code for that language
*/
const mapLingvaCode = (langCode) => {
	const resMappings = mappings["response"];
	return isKeyOf(resMappings)(langCode) ? resMappings[langCode] : langCode;
};
const filteredLanguages = (type) => {
	const filteredEntries = Object.entries(languages).filter(([code]) => !Object.keys(exceptions[type]).includes(code));
	return Object.fromEntries(filteredEntries);
};
const languageList = {
	all: languages,
	source: filteredLanguages(LanguageType.SOURCE),
	target: filteredLanguages(LanguageType.TARGET)
};
// src/utils/parse.ts
const detected = ([source, target, detected, extra]) => {
	const code = source?.[2] ?? target?.[3] ?? detected ?? extra?.[8] ?? extra?.[5]?.[0]?.[0]?.[3];
	return code ? mapLingvaCode(code) : void 0;
};
const typo = ([source]) => source?.[1]?.[0]?.[4] ?? void 0;
const pronunciation = {
	query: ([source]) => source?.[0] ?? void 0,
	translation: ([, target]) => target?.[0]?.[0]?.[1] ?? void 0
};
const list = {
	definitions: ({ 3: extra }) => extra?.[1]?.[0]?.map(([type, defList]) => ({
		type,
		list: defList?.map(({ 0: definition, 1: example, 4: fieldWrapper, 5: synList }) => ({
			definition,
			example,
			field: fieldWrapper?.[0]?.[0],
			synonyms: synList?.flatMap((synItem) => synItem?.[0]?.map(([item]) => item))?.filter((item) => !!item) ?? []
		})) ?? []
	})) ?? [],
	examples: ({ 3: extra }) => extra?.[2]?.[0]?.map(([, item]) => item) ?? [],
	similar: ({ 3: extra }) => extra?.[3]?.[0] ?? [],
	translations: ({ 3: extra }) => extra?.[5]?.[0]?.map(([type, transList]) => ({
		type,
		list: transList?.map(([word, article, meanings, frequency]) => ({
			word,
			article: article ?? void 0,
			meanings,
			frequency: 4 - frequency
		})) ?? []
	})) ?? []
};
const isObject = (value) => typeof value === "object";
const undefinedFields = (obj) => {
	if (Array.isArray(obj)) return obj.filter((item) => !!item).map((item) => isObject(item) ? undefinedFields(item) : item);
	const entries = Object.entries(obj).filter((entry) => !!entry[1]).map(([key, value]) => [key, isObject(value) ? undefinedFields(value) : value]);
	return Object.fromEntries(entries);
};
// src/info.ts
/**
* Retrieves the full translation information given a pair of languages and a query
* @param source - The code of the language to translate from
* @param target - The code of the language to translate to
* @param query - The text to be translated
* @returns An element with all the information, as defined in {@link TranslationInfo}
*/
const getTranslationInfo = async (source, target, query) => {
	const parsedSource = mapGoogleCode(source);
	const parsedTarget = mapGoogleCode(target);
	const reqData = JSON.stringify([[
		query,
		parsedSource,
		parsedTarget,
		true
	], [null]]);
	const reqBoilerplate = JSON.stringify([[[
		"MkEWBc",
		reqData,
		null,
		"generic"
	]]]);
	const body = "f.req=" + encodeURIComponent(reqBoilerplate);
	const data = await (0, ofetch.$fetch)("https://translate.google.com/_/TranslateWebserverUi/data/batchexecute?rpcids=MkEWBc&rt=c", {
		method: "POST",
		body,
		headers: {
			"User-Agent": new user_agents.default().toString(),
			"Content-Type": "application/x-www-form-urlencoded"
		}
	});
	const resBoilerplate = JSON.parse(data?.split("\n")?.[3]);
	const resData = JSON.parse(resBoilerplate?.[0]?.[2]);
	if (!resData) return null;
	return undefinedFields({
		detectedSource: source === "auto" ? detected(resData) : void 0,
		typo: typo(resData),
		pronunciation: {
			query: pronunciation.query(resData),
			translation: pronunciation.translation(resData)
		},
		definitions: list.definitions(resData),
		examples: list.examples(resData),
		similar: list.similar(resData),
		extraTranslations: list.translations(resData)
	});
};
// src/text.ts
/**
* Retrieves the translation given a pair of languages and a query
* @param source - The code of the language to translate from
* @param target - The code of the language to translate to
* @param query - The text to be translated
* @returns A single {@link string} with the translated text
*/
const getTranslationText = async (source, target, query) => {
	if (!source || !target || !query.trim() || encodeURIComponent(query).length > 7500) return null;
	const result = await (0, ofetch.$fetch)("https://translate.googleapis.com/translate_a/single", {
		query: {
			client: "gtx",
			sl: mapGoogleCode(source),
			tl: mapGoogleCode(target),
			dt: "t",
			q: query
		},
		retry: 0,
		timeout: 1e4
	});
	const segments = Array.isArray(result) && result[0];
	if (!Array.isArray(segments)) return null;
	const translation = segments.map((segment) => Array.isArray(segment) && typeof segment[0] === "string" ? segment[0] : "").join("");
	return translation.trim() ? translation : null;
};
// src/audio.ts
/**
* Retrieves an audio buffer of the given text in the given language
* @param lang - The code of the language to be used as the TTS voice
* @param text - The text to be converted into speech
* @param [isSlow=false] - Whether the audio should be slowed down or not
* @returns An array of numbers that represents a {@link Uint8Array} of the audio buffer
*/
const getAudio = async (lang, text, isSlow = false) => {
	try {
		const parsedLang = mapGoogleCode(lang);
		const lastSpace = text.lastIndexOf(" ", 200);
		const slicedText = text.slice(0, text.length > 200 && lastSpace !== -1 ? lastSpace : 200);
		const encodedText = encodeURIComponent(slicedText);
		const textLength = slicedText.length;
		const data = await (0, ofetch.$fetch)(`https://translate.google.com/translate_tts?tl=${parsedLang}&q=${encodedText}&textlen=${textLength}&speed=${isSlow ? .1 : 1}&client=tw-ob`, {
			headers: { "User-Agent": new user_agents.default().toString() },
			responseType: "arrayBuffer"
		});
		return data ? Array.from(new Uint8Array(data)) : null;
	} catch (err) {
		if (err.statusCode === 400) return null;
		else throw err;
	}
};
exports.LanguageType = LanguageType;
exports.getAudio = getAudio;
exports.getTranslationInfo = getTranslationInfo;
exports.getTranslationText = getTranslationText;
exports.isValidCode = isValidCode;
exports.languageList = languageList;
exports.mapGoogleCode = mapGoogleCode;
exports.mapLingvaCode = mapLingvaCode;
exports.replaceExceptedCode = replaceExceptedCode;
