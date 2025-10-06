"use strict";
(self.__LOADABLE_LOADED_CHUNKS__ = self.__LOADABLE_LOADED_CHUNKS__ || []).push([
    [6149], {
        16798: (e, t, s) => {
            s.d(t, {
                A: () => S
            });
            var i = s(77775),
                a = s(98139),
                n = s.n(a),
                o = s(92174),
                r = s(65742);
            const c = {
                searchTypeSelector: "LandingSearchForm_searchTypeSelector__4AMev",
                mobileSearch: "LandingSearchForm_mobileSearch__yVDUP",
                mobileSearchWrapper: "LandingSearchForm_mobileSearchWrapper__1gVEc",
                searchType: "LandingSearchForm_searchType__2IjlV",
                searchTypeTab: "LandingSearchForm_searchTypeTab__8x1c5",
                activeTab: "LandingSearchForm_activeTab__klrWV",
                locationAddress: "LandingSearchForm_locationAddress__M0Bkp",
                locationAutocompleteInputIcon: "LandingSearchForm_locationAutocompleteInputIcon__BKSER",
                keywordsInput: "LandingSearchForm_keywordsInput__3ujQH",
                chooseDateSec: "LandingSearchForm_chooseDateSec__hQZNZ",
                heroSearchBar: "LandingSearchForm_heroSearchBar__-7Fjs",
                findAbout: "LandingSearchForm_findAbout__e89jj",
                heroSearch: "LandingSearchForm_heroSearch__SbD1w",
                submitButton: "LandingSearchForm_submitButton__mwMGv",
                landingLocationSearch: "LandingSearchForm_landingLocationSearch__oq912",
                searchBtn: "LandingSearchForm_searchBtn__meIVi",
                guestsWrapper: "LandingSearchForm_guestsWrapper__MSlhR",
                guestsBtn: "LandingSearchForm_guestsBtn__tWV0I",
                guestsDropdown: "LandingSearchForm_guestsDropdown__wpwtR",
                choosePassangers: "LandingSearchForm_choosePassangers__r-J5n",
                passangerType: "LandingSearchForm_passangerType__zQ8M3",
                passangerCount: "LandingSearchForm_passangerCount__cXEa1",
                totalPersons: "LandingSearchForm_totalPersons__3SsTK",
                personCategory: "LandingSearchForm_personCategory__UDjJ2",
                selectBox: "LandingSearchForm_selectBox__zjSlx",
                checkBox: "LandingSearchForm_checkBox__Rp2Z+",
                applyBtn: "LandingSearchForm_applyBtn__GHThy",
                travelDateSection: "LandingSearchForm_travelDateSection__fbhRx",
                searchPageFilter: "LandingSearchForm_searchPageFilter__4U1NE",
                searchIcon: "LandingSearchForm_searchIcon__xyGcJ",
                footerBtn: "LandingSearchForm_footerBtn__fhwId",
                clearFilter: "LandingSearchForm_clearFilter__cYbet",
                descriptionContainer: "LandingSearchForm_descriptionContainer__0S5-C",
                petsDescription: "LandingSearchForm_petsDescription__rquNS"
            };
            var l = s(82678),
                d = s(77344),
                h = s(50957),
                m = s(70579);
            const g = e => e,
                S = (0, o.j4)((e => {
                    const {
                        viewport: t,
                        onSubmit: s,
                        submitInProgress: a,
                        rootClassName: o,
                        className: S,
                        intl: p,
                        isSearchPageFilter: u,
                        isMobileSearch: f
                    } = e, A = t.width > 0 && t.width < 768;
                    return (0, m.jsx)(i.lV, { ...e,
                        initialValues: {
                            searchType: d.nX.LOCATION
                        },
                        render: e => {
                            const {
                                values: t,
                                handleSubmit: s,
                                form: v
                            } = e, x = n()(o || c.root, S, {
                                [c.searchPageFilter]: u,
                                [c.mobileSearch]: f
                            }), {
                                searchType: j
                            } = t || {}, C = e => {
                                v.change("location", {
                                    search: e.address || e.description,
                                    selectedPlace: e
                                }), v.submit()
                            };
                            return (0, m.jsxs)(r.lV, {
                                className: x,
                                onSubmit: s,
                                children: [A ? (0, m.jsxs)("div", {
                                    className: c.mobileSearchWrapper,
                                    children: [(0, m.jsx)("h2", {
                                        children: p.formatMessage({
                                            id: "LandingSearchForm.where"
                                        })
                                    }), (0, m.jsx)("div", {
                                        className: c.searchType,
                                        children: h.SEARCH_TYPE_OPTIONS.map((e => {
                                            let {
                                                value: t,
                                                messageId: s
                                            } = e;
                                            return (0, m.jsxs)("div", {
                                                className: n()(c.searchTypeTab, j === t ? c.activeTab : null),
                                                onClick: () => {
                                                    return e = t, void v.change("searchType", e);
                                                    var e
                                                },
                                                children: ["keywords" === t ? (0, m.jsx)(r.FI, {
                                                    name: "keywordSearch"
                                                }) : (0, m.jsx)(r.FI, {
                                                    name: "locationSearch"
                                                }), (0, m.jsx)("h2", {
                                                    children: p.formatMessage({
                                                        id: s
                                                    })
                                                }), (0, m.jsx)("p", {
                                                    children: p.formatMessage({
                                                        id: "LandingSearchForm.popularHint"
                                                    })
                                                })]
                                            }, t)
                                        }))
                                    }), j === d.nX.LOCATION && (0, m.jsx)(r.Ib, {
                                        rootClassName: c.locationAddress,
                                        inputClassName: c.locationAutocompleteInput,
                                        iconClassName: c.locationAutocompleteInputIcon,
                                        predictionsClassName: c.predictionsRoot,
                                        validClassName: c.validLocation,
                                        name: "location",
                                        label: "",
                                        placeholder: p.formatMessage({
                                            id: "LandingSearchForm.locationPlaceholder"
                                        }),
                                        useDefaultPredictions: !0,
                                        format: g,
                                        valueFromForm: t.location,
                                        onChange: e => {
                                            v.change("location", e)
                                        },
                                        onPlaceSelected: C
                                    }), j === d.nX.KEYWORDS && (0, m.jsx)(r.k7, {
                                        type: "text",
                                        className: c.keywordsInput,
                                        id: "keywords",
                                        name: "keywords",
                                        placeholder: p.formatMessage({
                                            id: "LandingSearchForm.keywordsPlaceholder"
                                        })
                                    })]
                                }) : (0, m.jsx)(i.D0, {
                                    name: "searchType",
                                    component: "select",
                                    className: c.searchTypeSelector,
                                    children: h.SEARCH_TYPE_OPTIONS.map((e => {
                                        let {
                                            value: t,
                                            messageId: s
                                        } = e;
                                        return (0, m.jsx)("option", {
                                            value: t,
                                            children: p.formatMessage({
                                                id: s
                                            })
                                        }, t)
                                    }))
                                }), A ? null : (0, m.jsxs)(m.Fragment, {
                                    children: [j === d.nX.LOCATION && (0, m.jsx)(r.Ib, {
                                        rootClassName: c.locationAddress,
                                        inputClassName: c.locationAutocompleteInput,
                                        iconClassName: c.locationAutocompleteInputIcon,
                                        predictionsClassName: c.predictionsRoot,
                                        validClassName: c.validLocation,
                                        name: "location",
                                        label: "",
                                        placeholder: p.formatMessage({
                                            id: "LandingSearchForm.locationPlaceholder"
                                        }),
                                        useDefaultPredictions: !0,
                                        format: g,
                                        valueFromForm: t.location,
                                        onChange: e => {
                                            v.change("location", e)
                                        },
                                        onPlaceSelected: C
                                    }), j === d.nX.KEYWORDS && (0, m.jsx)(r.k7, {
                                        type: "text",
                                        className: c.keywordsInput,
                                        id: "keywords",
                                        name: "keywords",
                                        placeholder: p.formatMessage({
                                            id: "LandingSearchForm.keywordsPlaceholder"
                                        })
                                    })]
                                }), A ? " " : (0, m.jsx)(r.$n, {
                                    className: n()({
                                        [c.searchIcon]: u,
                                        [c.searchBtn]: !u
                                    }),
                                    type: "submit",
                                    inProgress: a,
                                    children: (0, m.jsx)(l.A, {})
                                })]
                            })
                        }
                    })
                }))
        },
        17665: (e, t, s) => {
            s.d(t, {
                b: () => g,
                A: () => S
            });
            s(65043);
            var i = s(98139),
                a = s.n(i),
                n = (s(44356), s(65742));
            const o = "SearchResultsPanel_root__gQimk",
                r = "SearchResultsPanel_listingCardsMapVariant__GtiGz",
                c = "SearchResultsPanel_listingCard__52V2B",
                l = "SearchResultsPanel_searchPageResultPanel__xMhVd",
                d = "SearchResultsPanel_listingCards__ch84E",
                h = "SearchResultsPanel_pagination__kJnUC";
            var m = s(70579);
            const g = e => {
                    if (e) {
                        const e = 62.5;
                        return ["(max-width: 767px) 100vw", `(max-width: 1023px) ${50}vw`, `(max-width: 1920px) ${e/2}vw`, e / 3 + "vw"].join(", ")
                    }
                    return ["(max-width: 549px) 100vw", "(max-width: 767px) 50vw", "(max-width: 1439px) 26vw", "(max-width: 1920px) 18vw", "14vw"].join(", ")
                },
                S = e => {
                    const {
                        className: t,
                        rootClassName: s,
                        listings: i = [],
                        pagination: S,
                        search: p,
                        setActiveListing: u,
                        isMapVariant: f,
                        isSearchPageFilter: A
                    } = e, v = a()(s || o, t, A ? l : null), x = S && S.totalPages > 1 ? (0, m.jsx)(n.cc, {
                        className: h,
                        pageName: "SearchPage",
                        pageSearchParams: p,
                        pagination: S
                    }) : null;
                    return (0, m.jsxs)("div", {
                        className: v,
                        children: [(0, m.jsxs)("div", {
                            className: f ? r : d,
                            children: [i.map((e => (0, m.jsx)(n.l, {
                                className: c,
                                listing: e,
                                renderSizes: g(f),
                                setActiveListing: u
                            }, e.id.uuid))), e.children]
                        }), x]
                    })
                }
        },
        36340: (e, t, s) => {
            s.d(t, {
                ER: () => a,
                ig: () => o,
                k4: () => n,
                kg: () => i
            });
            const i = "asc",
                a = "desc",
                n = 50,
                o = 200
        },
        80543: (e, t, s) => {
            s.r(t), s.d(t, {
                LandingPageComponent: () => ae,
                default: () => oe
            });
            var i = s(65043),
                a = s(65173),
                n = s.n(a),
                o = s(16096),
                r = s(22166),
                c = s(91688),
                l = s(92174),
                d = s(65742),
                h = s(31895),
                m = s(73701),
                g = s(79818),
                S = s(63775);
            const p = {
                sticky: "LandingPage_sticky__xmLbE",
                sectionTitle: "LandingPage_sectionTitle__Fjdgf h2",
                sectionSubHeading: "LandingPage_sectionSubHeading__mFOVu sectionSubHeading"
            };
            var u = s(42878),
                f = s(58107),
                A = s(84539),
                v = s(76732),
                x = s(16798),
                j = s(86213),
                C = s(55346);
            const w = {
                heroContainer: "SectionHero_heroContainer__o4qiG",
                contentWidth: "SectionHero_contentWidth__+BNf3",
                heroContent: "SectionHero_heroContent__-ErpP",
                bottomContent: "SectionHero_bottomContent__YWoTd",
                keywords: "SectionHero_keywords__8eBcm",
                keyword: "SectionHero_keyword__oq0Fe",
                heroSearchSec: "SectionHero_heroSearchSec__4OMXU",
                landingSearchForm: "SectionHero_landingSearchForm__9aT25",
                title: "SectionHero_title__HW4fp h1",
                sectionSubHeading: "SectionHero_sectionSubHeading__9SNMs sectionSubHeading",
                mobileSearch: "SectionHero_mobileSearch__GkUvR",
                headingSkeleton: "SectionHero_headingSkeleton__dVJ1W",
                shimmer: "SectionHero_shimmer__8cUiB",
                descriptionSkeleton: "SectionHero_descriptionSkeleton__yU3fj",
                searchSkeleton: "SectionHero_searchSkeleton__pSNof",
                keywordsSkeleton: "SectionHero_keywordsSkeleton__i-VFg"
            };
            var M = s(92943),
                N = s(83120),
                b = s(36340),
                I = s(77344),
                y = s(70579);
            const {
                LatLng: W,
                LatLngBounds: _
            } = C.gK;
            const D = function(e) {
                const {
                    history: t,
                    viewport: s,
                    onManageDisableScrolling: a
                } = e, n = (0, r.d4)(M.as), o = (0, N.Qb)(n), c = null === o || void 0 === o ? void 0 : o.length, h = s.width > 0 && s.width < 768, m = (0, l.tz)(), g = (0, v.Z6)(), [S, p] = (0, i.useState)(!1), [u, f] = (0, i.useState)(!1), [C, D] = (0, i.useState)(!0), P = (0, i.useRef)(!1);
                (0, i.useEffect)((() => {
                    const e = setTimeout((() => {
                        D(!1)
                    }), 300);
                    return () => clearTimeout(e)
                }), []);
                const k = [{
                        name: m.formatMessage({
                            id: "SectionHero.mooringBuoy"
                        }),
                        search: "pub_category=mooringBuoy"
                    }, {
                        name: m.formatMessage({
                            id: "SectionHero.privateDock"
                        }),
                        search: "pub_category=privateDock"
                    }],
                    H = (0, i.useCallback)((async e => {
                        if (!P.current) {
                            P.current = !0, p(!0);
                            try {
                                const {
                                    searchType: i = "",
                                    keywords: a = "",
                                    location: n = {}
                                } = e, {
                                    search: o = "",
                                    selectedPlace: r = {}
                                } = n, {
                                    bounds: l
                                } = r || {};
                                let d = {};
                                if (i === I.nX.KEYWORDS) d.keywords = a;
                                else {
                                    let e = o,
                                        t = l;
                                    if (!t) try {
                                        const {
                                            city: s,
                                            latitude: i,
                                            longitude: a
                                        } = (await j.A.get("https://ipapi.co/json")).data;
                                        e = s || e, t = new _(new W(i + .01, a + .01), new W(i - .01, a - .01))
                                    } catch (s) {
                                        console.error("Geolocation fallback failed:", s)
                                    }
                                    t && (d.bounds = t)
                                }
                                c && (d.pub_maxBoatSize = `${Math.round(c)},${b.ig}`);
                                const h = (0, A.__)("SearchPage", g, {}, d);
                                t.push(h, {
                                    searchType: i
                                })
                            } finally {
                                P.current = !1, p(!1)
                            }
                        }
                    }), [t, g, c]),
                    L = m.formatMessage({
                        id: "SectionHero.title"
                    }),
                    E = m.formatMessage({
                        id: "SectionHero.description"
                    }),
                    B = m.formatMessage({
                        id: "SectionHero.viewAvailable"
                    }),
                    O = (0, y.jsxs)("div", {
                        className: w.heroContent,
                        children: [(0, y.jsx)(d.DZ, {
                            as: "h1",
                            rootClassName: w.heading,
                            children: L
                        }), (0, y.jsx)("p", {
                            children: E
                        }), (0, y.jsx)("div", {
                            className: w.heroSearchSec,
                            children: h ? (0, y.jsxs)("div", {
                                className: w.mobileSearch,
                                onClick: () => f(!0),
                                children: [(0, y.jsx)(d.FI, {
                                    name: "searchIcon"
                                }), " ", m.formatMessage({
                                    id: "SectionHero.startSearch"
                                })]
                            }) : (0, y.jsx)(x.A, {
                                initialValues: {
                                    searchType: I.nX.LOCATION
                                },
                                rootClassName: w.landingSearchForm,
                                onSubmit: H,
                                submitInProgress: S,
                                intl: m,
                                viewport: s
                            })
                        }), (0, y.jsx)("div", {
                            className: w.bottomContent,
                            children: (0, y.jsxs)("div", {
                                className: w.keywords,
                                children: [(0, y.jsx)("span", {
                                    className: w.keyword,
                                    children: B
                                }), k.map(((e, t) => (0, y.jsx)(d.GF, {
                                    className: w.keyword,
                                    name: "SearchPage",
                                    to: {
                                        search: null === e || void 0 === e ? void 0 : e.search
                                    },
                                    children: e.name
                                }, t)))]
                            })
                        }), (0, y.jsx)(d.aF, {
                            id: "SectionHero.SearchModal",
                            isOpen: u,
                            onClose: () => {
                                f(!1)
                            },
                            usePortal: !0,
                            onManageDisableScrolling: a,
                            children: (0, y.jsx)(x.A, {
                                initialValues: {
                                    searchType: I.nX.LOCATION
                                },
                                rootClassName: w.landingSearchForm,
                                onSubmit: H,
                                submitInProgress: S,
                                intl: m,
                                viewport: s,
                                isMobileSearch: !0
                            })
                        })]
                    });
                return (0, y.jsx)("div", {
                    className: w.heroContainer,
                    children: (0, y.jsx)("div", {
                        className: w.contentWidth,
                        children: O
                    })
                })
            };
            var P = s(44104);
            const k = {
                moreAbout: "Sections_moreAbout__i3Gh1",
                contentWidth: "Sections_contentWidth__rQB7m",
                sectionHead: "Sections_sectionHead__bxYPD",
                leftSec: "Sections_leftSec__6v-RJ",
                moreHealers: "Sections_moreHealers__AFB4f",
                healingPractitioner: "Sections_healingPractitioner__mqp97",
                category: "Sections_category__pDCKo",
                findSessions: "Sections_findSessions__nPnVe",
                reviewsContainer: "Sections_reviewsContainer__Fxvoc",
                reviewsDescription: "Sections_reviewsDescription__-hznc",
                ratingSec: "Sections_ratingSec__hMwMa",
                starRating: "Sections_starRating__OpOr8",
                reviewsSlider: "Sections_reviewsSlider__HBUXS",
                sliderItem: "Sections_sliderItem__iQTXh",
                userBlock: "Sections_userBlock__OK1Vq",
                userImg: "Sections_userImg__8MHlz",
                userInfo: "Sections_userInfo__DO5do",
                moreInfoBlock: "Sections_moreInfoBlock__qfnTB",
                sliderNav: "Sections_sliderNav__QeYkF",
                sliderProgress: "Sections_sliderProgress__1mQpO",
                completedStep: "Sections_completedStep__wouiH",
                newsletterSec: "Sections_newsletterSec__KrfPy",
                newsletterImg: "Sections_newsletterImg__z0qF2",
                newsletterInfo: "Sections_newsletterInfo__YjF5X",
                rightSec: "Sections_rightSec__6qnrA",
                formRow: "Sections_formRow__EXMIZ",
                popularMoorage: "Sections_popularMoorage__Up5MH",
                card: "Sections_card__ZS11E",
                cardDetails: "Sections_cardDetails__gOnCL",
                button: "Sections_button__TNw-u whiteBtn",
                listingCard: "Sections_listingCard__abjpG",
                interestedSection: "Sections_interestedSection__i5MWc",
                bannerContent: "Sections_bannerContent__SU8oA",
                bannerLeft: "Sections_bannerLeft__eLVdY",
                testimonialSection: "Sections_testimonialSection__r1Sum",
                testimonialCard: "Sections_testimonialCard__kWUcX",
                userinfo: "Sections_userinfo__wbMVF",
                faqContentWrapper: "Sections_faqContentWrapper__8vxy4 sectionPadding",
                faqContent: "Sections_faqContent__k01Cp",
                faqSection: "Sections_faqSection__5Kae9",
                faqCard: "Sections_faqCard__bD1xy",
                activeFAQ: "Sections_activeFAQ__54EI7",
                faqIcon: "Sections_faqIcon__DUbZ1",
                faqBody: "Sections_faqBody__FE585",
                faqHeading: "Sections_faqHeading__IduMi",
                faqDescription: "Sections_faqDescription__AUolP",
                destinationSection: "Sections_destinationSection__8XR3E",
                destinationBlock: "Sections_destinationBlock__V8dzI",
                destinationContent: "Sections_destinationContent__4xmOU",
                makeDifferentSection: "Sections_makeDifferentSection__ILsn-",
                makeDifferentContent: "Sections_makeDifferentContent__+9N+Q",
                makeDifferentBlock: "Sections_makeDifferentBlock__a44oT",
                makeDifferentImg: "Sections_makeDifferentImg__enAaE",
                errorWrapper: "Sections_errorWrapper__0GKt0",
                otpContainer: "Sections_otpContainer__4G1xQ",
                otpInput: "Sections_otpInput__KNCbC"
            };
            const H = function() {
                const e = (0, l.tz)(),
                    t = [{
                        icon: "data:image/png;base64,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",
                        title: e.formatMessage({
                            id: "HowItWorks.find"
                        }),
                        description: e.formatMessage({
                            id: "HowItWorks.findDescription"
                        })
                    }, {
                        icon: "data:image/png;base64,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",
                        title: e.formatMessage({
                            id: "HowItWorks.reserve"
                        }),
                        description: e.formatMessage({
                            id: "HowItWorks.reserveDescription"
                        })
                    }, {
                        icon: "data:image/png;base64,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",
                        title: e.formatMessage({
                            id: "HowItWorks.relax"
                        }),
                        description: e.formatMessage({
                            id: "HowItWorks.relaxDescription"
                        })
                    }];
                return (0, y.jsxs)("div", {
                    className: k.moreAbout,
                    children: [(0, y.jsx)("div", {
                        className: k.contentWidth,
                        children: (0, y.jsx)("div", {
                            className: k.sectionHead,
                            children: (0, y.jsx)("div", {
                                className: k.leftSec,
                                children: (0, y.jsx)("h2", {
                                    children: e.formatMessage({
                                        id: "HowItWorks.title"
                                    })
                                })
                            })
                        })
                    }), (0, y.jsx)("div", {
                        className: k.contentWidth,
                        children: t.map(((e, t) => (0, y.jsxs)("div", {
                            className: k.moreInfoBlock,
                            children: [(0, y.jsx)("img", {
                                src: e.icon,
                                alt: e.title
                            }), (0, y.jsx)("h4", {
                                children: e.title
                            }), (0, y.jsx)("p", {
                                children: e.description
                            })]
                        }, t)))
                    })]
                })
            };
            var L = s(92382),
                E = s(17665);
            s(8101), s(73589);

            function B(e) {
                const {
                    className: t,
                    onClick: s
                } = e;
                return (0, y.jsx)("div", {
                    className: t,
                    onClick: s,
                    children: (0, y.jsx)(d.FI, {
                        name: "rightArrow"
                    })
                })
            }

            function O(e) {
                const {
                    className: t,
                    onClick: s
                } = e;
                return (0, y.jsx)("div", {
                    className: t,
                    onClick: s,
                    children: (0, y.jsx)(d.FI, {
                        name: "leftArrow"
                    })
                })
            }
            const Y = {
                dots: !1,
                infinite: !0,
                autoplay: !1,
                autoplaySpeed: 2e3,
                speed: 500,
                slidesToShow: 4,
                slidesToScroll: 1,
                variableWidth: !1,
                focusOnSelect: !1,
                centerMode: !1,
                nextArrow: (0, y.jsx)(B, {}),
                prevArrow: (0, y.jsx)(O, {}),
                responsive: [{
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3,
                        variableWidth: !1
                    }
                }, {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 2,
                        variableWidth: !1
                    }
                }, {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        variableWidth: !1
                    }
                }]
            };
            const Q = function(e) {
                const {
                    listings: t
                } = e, s = (0, l.tz)(), i = s.formatMessage({
                    id: "PopularMoorage.title"
                }), a = (s.formatMessage({
                    id: "PopularMoorage.description"
                }), s.formatMessage({
                    id: "PopularMoorage.viewAllMoorage"
                }));
                return (0, y.jsxs)("div", {
                    className: k.popularMoorage,
                    children: [(0, y.jsx)("div", {
                        className: k.contentWidth,
                        children: (0, y.jsxs)("div", {
                            className: k.sectionHead,
                            children: [(0, y.jsx)("div", {
                                className: k.leftSec,
                                children: (0, y.jsx)("h2", {
                                    children: i
                                })
                            }), (0, y.jsx)("div", {
                                className: k.rightSec,
                                children: (0, y.jsx)(d.GF, {
                                    name: "SearchPage",
                                    children: a
                                })
                            })]
                        })
                    }), (0, y.jsx)("div", {
                        className: k.contentWidth,
                        children: (0, y.jsx)(L.A, { ...Y,
                            children: t.map((e => (0, y.jsx)(d.l, {
                                className: k.listingCard,
                                listing: e,
                                renderSizes: (0, E.b)(!0),
                                setActiveListing: () => {}
                            }, e.id.uuid)))
                        })
                    })]
                })
            };
            var F = s(703);
            s.p;
            const q = function() {
                const e = (0, l.tz)(),
                    t = e.formatMessage({
                        id: "InterestedInBecomingHost.title"
                    }),
                    s = e.formatMessage({
                        id: "InterestedInBecomingHost.description1"
                    }),
                    i = (e.formatMessage({
                        id: "InterestedInBecomingHost.description2"
                    }), e.formatMessage({
                        id: "InterestedInBecomingHost.interestedText"
                    }));
                return (0, y.jsx)("div", {
                    className: k.interestedSection,
                    children: (0, y.jsxs)("div", {
                        className: k.bannerContent,
                        children: [(0, y.jsxs)("div", {
                            className: k.bannerLeft,
                            children: [(0, y.jsx)("h2", {
                                children: t
                            }), (0, y.jsx)("p", {
                                children: s
                            })]
                        }), (0, y.jsx)(d.Gr, {
                            target: "_self",
                            href: "/p/become-a-host",
                            children: i
                        })]
                    })
                })
            };

            function R(e) {
                const {
                    className: t,
                    onClick: s
                } = e;
                return (0, y.jsx)("div", {
                    className: t,
                    onClick: s,
                    children: (0, y.jsx)(d.FI, {
                        name: "rightArrow"
                    })
                })
            }

            function Z(e) {
                const {
                    className: t,
                    onClick: s
                } = e;
                return (0, y.jsx)("div", {
                    className: t,
                    onClick: s,
                    children: (0, y.jsx)(d.FI, {
                        name: "leftArrow"
                    })
                })
            }
            const T = function() {
                const e = (0, l.tz)(),
                    t = {
                        dots: !1,
                        infinite: !0,
                        autoplay: !1,
                        autoplaySpeed: 2e3,
                        speed: 500,
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        variableWidth: !1,
                        focusOnSelect: !1,
                        centerMode: !1,
                        nextArrow: (0, y.jsx)(R, {}),
                        prevArrow: (0, y.jsx)(Z, {}),
                        responsive: [{
                            breakpoint: 1024,
                            settings: {
                                slidesToShow: 2,
                                variableWidth: !1
                            }
                        }, {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 2,
                                variableWidth: !1
                            }
                        }, {
                            breakpoint: 480,
                            settings: {
                                slidesToShow: 1,
                                variableWidth: !1
                            }
                        }]
                    },
                    s = [{
                        user: e.formatMessage({
                            id: "CustomerTestimonials.first"
                        }),
                        description: e.formatMessage({
                            id: "CustomerTestimonials.firstDescription"
                        })
                    }, {
                        user: e.formatMessage({
                            id: "CustomerTestimonials.second"
                        }),
                        description: e.formatMessage({
                            id: "CustomerTestimonials.secondDescription"
                        })
                    }, {
                        user: e.formatMessage({
                            id: "CustomerTestimonials.third"
                        }),
                        description: e.formatMessage({
                            id: "CustomerTestimonials.thirdDescription"
                        })
                    }];
                return (0, y.jsx)("div", {
                    className: k.testimonialSection,
                    children: (0, y.jsxs)("div", {
                        className: k.contentWidth,
                        children: [(0, y.jsx)("div", {
                            className: k.sectionHead,
                            children: (0, y.jsx)("div", {
                                className: k.leftSec,
                                children: (0, y.jsx)("h2", {
                                    children: e.formatMessage({
                                        id: "CustomerTestimonials.title"
                                    })
                                })
                            })
                        }), (0, y.jsx)("div", {
                            className: k.contentWidth,
                            children: (0, y.jsx)(L.A, { ...t,
                                children: null === s || void 0 === s ? void 0 : s.map(((e, t) => (0, y.jsxs)("div", {
                                    className: k.testimonialCard,
                                    children: [(0, y.jsx)("p", {
                                        children: null === e || void 0 === e ? void 0 : e.description
                                    }), (0, y.jsx)("div", {
                                        className: k.userinfo,
                                        children: null === e || void 0 === e ? void 0 : e.user
                                    })]
                                }, t)))
                            })
                        })]
                    })
                })
            };
            s.p, s.p, s.p, s.p;
            const z = s.p + "static/media/safety.3e057be8a3ab074176f4.png",
                U = s.p + "static/media/Simple-pricing.035560f4482af35ad173.png",
                V = s.p + "static/media/Offset-moorage-maintenance-costs.9e2567c30f399543886f.png",
                K = s.p + "static/media/scuba.932a8c7adc32e67f21ff.png",
                X = s.p + "static/media/reef.762000110fc5cdd1eab3.png",
                G = s.p + "static/media/Community-driven.7b24522d9f94df491dc3.png";
            const J = function() {
                const e = (0, l.tz)(),
                    t = e.formatMessage({
                        id: "WhatMakeUsDifferent.title"
                    }),
                    s = [{
                        imgSrc: z,
                        titleId: "WhatMakesUsDifferent.onBuoyHostProtection.title",
                        descriptionId: "WhatMakesUsDifferent.onBuoyHostProtection.description"
                    }, {
                        imgSrc: K,
                        titleId: "WhatMakesUsDifferent.tieUpsYouCanTrust.title",
                        descriptionId: "WhatMakesUsDifferent.tieUpsYouCanTrust.description"
                    }, {
                        imgSrc: U,
                        titleId: "WhatMakesUsDifferent.simplePricing.title",
                        descriptionId: "WhatMakesUsDifferent.simplePricing.description"
                    }, {
                        imgSrc: V,
                        titleId: "WhatMakesUsDifferent.offsetMoorageMaintenanceCosts.title",
                        descriptionId: "WhatMakesUsDifferent.offsetMoorageMaintenanceCosts.description"
                    }, {
                        imgSrc: X,
                        titleId: "WhatMakesUsDifferent.environmentallyResponsible.title",
                        descriptionId: "WhatMakesUsDifferent.environmentallyResponsible.description"
                    }, {
                        imgSrc: G,
                        titleId: "WhatMakesUsDifferent.communityDriven.title",
                        descriptionId: "WhatMakesUsDifferent.communityDriven.description"
                    }];
                return (0, y.jsx)("div", {
                    className: k.makeDifferentSection,
                    children: (0, y.jsxs)("div", {
                        className: k.contentWidth,
                        children: [(0, y.jsx)("h1", {
                            children: t
                        }), (0, y.jsx)("div", {
                            className: k.makeDifferentContent,
                            children: s.map((t => {
                                let {
                                    imgSrc: s,
                                    titleId: i,
                                    descriptionId: a,
                                    extraTextId: n
                                } = t;
                                return (0, y.jsxs)("div", {
                                    className: k.makeDifferentBlock,
                                    children: [(0, y.jsx)("div", {
                                        className: k.makeDifferentImg,
                                        children: (0, y.jsx)("img", {
                                            src: s,
                                            alt: ""
                                        })
                                    }), (0, y.jsx)("h2", {
                                        children: e.formatMessage({
                                            id: i
                                        })
                                    }), (0, y.jsx)("p", {
                                        children: e.formatMessage({
                                            id: a
                                        })
                                    }), (0, y.jsx)("p", {
                                        children: n ? e.formatMessage({
                                            id: n
                                        }) : ""
                                    })]
                                }, i)
                            }))
                        })]
                    })
                })
            };
            var $ = s(98139),
                ee = s.n($),
                te = s(3434),
                se = s(79213);
            const ie = e => {
                    var t, s, a;
                    const {
                        intl: n
                    } = e, o = (0, r.wA)(), c = (0, r.d4)(se.XL), l = (0, r.d4)(se.Ru), [d, h] = (0, i.useState)(null);
                    (0, i.useEffect)((() => {
                        o((0, se.Wd)())
                    }), [o]);
                    const m = (0, i.useMemo)((() => (c || []).map((e => {
                        var t, s, i, a, n, o, r, c, l, d, h, m, g, S, p;
                        return {
                            id: null !== (t = null !== (s = null === e || void 0 === e ? void 0 : e.id) && void 0 !== s ? s : null === e || void 0 === e ? void 0 : e._id) && void 0 !== t ? t : Math.random(),
                            question: null !== (i = null !== (a = null === e || void 0 === e || null === (n = e.attributes) || void 0 === n ? void 0 : n.question) && void 0 !== a ? a : null === e || void 0 === e ? void 0 : e.question) && void 0 !== i ? i : "",
                            answer: null !== (o = null !== (r = null === e || void 0 === e || null === (c = e.attributes) || void 0 === c ? void 0 : c.answer) && void 0 !== r ? r : null === e || void 0 === e ? void 0 : e.answer) && void 0 !== o ? o : "",
                            category: null !== (l = null !== (d = null === e || void 0 === e || null === (h = e.attributes) || void 0 === h || null === (m = h.category) || void 0 === m || null === (g = m.data) || void 0 === g || null === (S = g.attributes) || void 0 === S ? void 0 : S.name) && void 0 !== d ? d : null === e || void 0 === e || null === (p = e.category) || void 0 === p ? void 0 : p.name) && void 0 !== l ? l : null
                        }
                    }))), [c]);
                    return (0, y.jsx)("div", {
                        className: k.faqContentWrapper,
                        children: (0, y.jsx)("div", {
                            className: k.contentWidth,
                            children: (0, y.jsxs)("div", {
                                className: k.faqContent,
                                children: [(0, y.jsx)("div", {
                                    className: k.sectionHead,
                                    children: (0, y.jsx)("div", {
                                        className: k.leftSec,
                                        children: (0, y.jsx)("h2", {
                                            children: (null === n || void 0 === n || null === (t = n.formatMessage) || void 0 === t ? void 0 : t.call(n, {
                                                id: "FAQSection.title",
                                                defaultMessage: "Frequently Asked Questions"
                                            })) || "Frequently Asked Questions"
                                        })
                                    })
                                }), l && (0, y.jsx)("div", {
                                    className: k.faqLoading,
                                    children: (null === n || void 0 === n || null === (s = n.formatMessage) || void 0 === s ? void 0 : s.call(n, {
                                        id: "FAQSection.loading",
                                        defaultMessage: "Loading FAQs\u2026"
                                    })) || "Loading FAQs\u2026"
                                }), !l && (!m || 0 === m.length) && (0, y.jsx)("div", {
                                    className: k.faqEmpty,
                                    children: (null === n || void 0 === n || null === (a = n.formatMessage) || void 0 === a ? void 0 : a.call(n, {
                                        id: "FAQSection.empty",
                                        defaultMessage: "No FAQs available yet."
                                    })) || "No FAQs available yet."
                                }), !l && (null === m || void 0 === m ? void 0 : m.length) > 0 && (0, y.jsx)("div", {
                                    className: k.faqSection,
                                    children: m.map(((e, t) => (0, y.jsxs)("div", {
                                        className: ee()(k.faqCard, {
                                            [k.activeFAQ]: d === t
                                        }),
                                        onClick: () => (e => {
                                            h(e === d ? null : e)
                                        })(t),
                                        children: [(0, y.jsxs)("div", {
                                            className: k.faqBody,
                                            children: [(0, y.jsx)("span", {
                                                className: k.faqHeading,
                                                children: e.question
                                            }), d === t && (0, y.jsx)("div", {
                                                className: k.faqDescription,
                                                dangerouslySetInnerHTML: {
                                                    __html: e.answer
                                                }
                                            })]
                                        }), (0, y.jsx)("span", {
                                            className: k.faqIcon,
                                            children: d === t ? (0, y.jsx)("span", {
                                                children: (0, y.jsx)(te.A, {
                                                    name: "faqOpenIcon"
                                                })
                                            }) : (0, y.jsx)("span", {
                                                children: (0, y.jsx)(te.A, {
                                                    name: "faqCloseIcon"
                                                })
                                            })
                                        })]
                                    }, e.id || t)))
                                })]
                            })
                        })
                    })
                },
                ae = e => {
                    const {
                        intl: t,
                        scrollingDisabled: s,
                        history: i,
                        listings: a,
                        viewport: n,
                        onManageDisableScrolling: o
                    } = e, r = (0, S._r)(), c = r.marketplaceName, l = t.formatMessage({
                        id: "LandingPage.schemaTitle"
                    }, {
                        siteTitle: c
                    }), g = t.formatMessage({
                        id: "LandingPage.schemaDescription"
                    }), A = `${r.marketplaceRootURL}${u}`;
                    return (0, y.jsx)(d.YW, {
                        className: p.root,
                        scrollingDisabled: s,
                        contentType: "website",
                        description: g,
                        title: l,
                        facebookImages: [{
                            url: u,
                            width: 1200,
                            height: 630
                        }],
                        twitterImages: [{
                            url: `${r.marketplaceRootURL}${f}`,
                            width: 600,
                            height: 314
                        }],
                        schema: {
                            "@context": "http://schema.org",
                            "@type": "WebPage",
                            description: g,
                            name: l,
                            image: [A]
                        },
                        children: (0, y.jsx)(d.JI, {
                            className: p.pageRoot,
                            topbar: (0, y.jsx)(h.A, {}),
                            footer: (0, y.jsx)(m.A, {}),
                            children: (0, y.jsxs)("div", {
                                className: p.pageContent,
                                children: [(0, y.jsx)(D, {
                                    viewport: n,
                                    history: i,
                                    onManageDisableScrolling: o
                                }), (0, y.jsx)(q, {}), (0, y.jsx)(H, {}), (0, y.jsx)(J, {}), (0, y.jsx)(ie, {
                                    viewport: n,
                                    intl: t
                                }), (0, y.jsx)(Q, {
                                    listings: a
                                }), (0, y.jsx)(T, {})]
                            })
                        })
                    })
                },
                {
                    bool: ne
                } = n(),
                oe = (0, o.Zz)(c.withRouter, (0, r.Ng)((e => {
                    const {
                        currentUser: t
                    } = e.user, {
                        currentPageResultIds: s
                    } = e.LandingPage;
                    return {
                        listings: (0, F.k_)(e, s),
                        scrollingDisabled: (0, P.kl)(e),
                        currentUser: t
                    }
                }), (e => ({
                    onManageDisableScrolling: (t, s) => e((0, P.l)(t, s))
                }))), g.LK, l.j4)(ae)
        }
    }
]);
//# sourceMappingURL=LandingPage.5e3f5b3b.chunk.js.map