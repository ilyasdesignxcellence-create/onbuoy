"use strict";
(self.__LOADABLE_LOADED_CHUNKS__ = self.__LOADABLE_LOADED_CHUNKS__ || []).push([
    [8347], {
        16798: (e, n, a) => {
            a.d(n, {
                A: () => m
            });
            var s = a(77775),
                o = a(98139),
                t = a.n(o),
                i = a(92174),
                r = a(65742);
            const l = {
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
            var c = a(82678),
                d = a(77344),
                u = a(50957),
                h = a(70579);
            const p = e => e,
                m = (0, i.j4)((e => {
                    const {
                        viewport: n,
                        onSubmit: a,
                        submitInProgress: o,
                        rootClassName: i,
                        className: m,
                        intl: g,
                        isSearchPageFilter: b,
                        isMobileSearch: _
                    } = e, x = n.width > 0 && n.width < 768;
                    return (0, h.jsx)(s.lV, { ...e,
                        initialValues: {
                            searchType: d.nX.LOCATION
                        },
                        render: e => {
                            const {
                                values: n,
                                handleSubmit: a,
                                form: L
                            } = e, k = t()(i || l.root, m, {
                                [l.searchPageFilter]: b,
                                [l.mobileSearch]: _
                            }), {
                                searchType: v
                            } = n || {}, f = e => {
                                L.change("location", {
                                    search: e.address || e.description,
                                    selectedPlace: e
                                }), L.submit()
                            };
                            return (0, h.jsxs)(r.lV, {
                                className: k,
                                onSubmit: a,
                                children: [x ? (0, h.jsxs)("div", {
                                    className: l.mobileSearchWrapper,
                                    children: [(0, h.jsx)("h2", {
                                        children: g.formatMessage({
                                            id: "LandingSearchForm.where"
                                        })
                                    }), (0, h.jsx)("div", {
                                        className: l.searchType,
                                        children: u.SEARCH_TYPE_OPTIONS.map((e => {
                                            let {
                                                value: n,
                                                messageId: a
                                            } = e;
                                            return (0, h.jsxs)("div", {
                                                className: t()(l.searchTypeTab, v === n ? l.activeTab : null),
                                                onClick: () => {
                                                    return e = n, void L.change("searchType", e);
                                                    var e
                                                },
                                                children: ["keywords" === n ? (0, h.jsx)(r.FI, {
                                                    name: "keywordSearch"
                                                }) : (0, h.jsx)(r.FI, {
                                                    name: "locationSearch"
                                                }), (0, h.jsx)("h2", {
                                                    children: g.formatMessage({
                                                        id: a
                                                    })
                                                }), (0, h.jsx)("p", {
                                                    children: g.formatMessage({
                                                        id: "LandingSearchForm.popularHint"
                                                    })
                                                })]
                                            }, n)
                                        }))
                                    }), v === d.nX.LOCATION && (0, h.jsx)(r.Ib, {
                                        rootClassName: l.locationAddress,
                                        inputClassName: l.locationAutocompleteInput,
                                        iconClassName: l.locationAutocompleteInputIcon,
                                        predictionsClassName: l.predictionsRoot,
                                        validClassName: l.validLocation,
                                        name: "location",
                                        label: "",
                                        placeholder: g.formatMessage({
                                            id: "LandingSearchForm.locationPlaceholder"
                                        }),
                                        useDefaultPredictions: !0,
                                        format: p,
                                        valueFromForm: n.location,
                                        onChange: e => {
                                            L.change("location", e)
                                        },
                                        onPlaceSelected: f
                                    }), v === d.nX.KEYWORDS && (0, h.jsx)(r.k7, {
                                        type: "text",
                                        className: l.keywordsInput,
                                        id: "keywords",
                                        name: "keywords",
                                        placeholder: g.formatMessage({
                                            id: "LandingSearchForm.keywordsPlaceholder"
                                        })
                                    })]
                                }) : (0, h.jsx)(s.D0, {
                                    name: "searchType",
                                    component: "select",
                                    className: l.searchTypeSelector,
                                    children: u.SEARCH_TYPE_OPTIONS.map((e => {
                                        let {
                                            value: n,
                                            messageId: a
                                        } = e;
                                        return (0, h.jsx)("option", {
                                            value: n,
                                            children: g.formatMessage({
                                                id: a
                                            })
                                        }, n)
                                    }))
                                }), x ? null : (0, h.jsxs)(h.Fragment, {
                                    children: [v === d.nX.LOCATION && (0, h.jsx)(r.Ib, {
                                        rootClassName: l.locationAddress,
                                        inputClassName: l.locationAutocompleteInput,
                                        iconClassName: l.locationAutocompleteInputIcon,
                                        predictionsClassName: l.predictionsRoot,
                                        validClassName: l.validLocation,
                                        name: "location",
                                        label: "",
                                        placeholder: g.formatMessage({
                                            id: "LandingSearchForm.locationPlaceholder"
                                        }),
                                        useDefaultPredictions: !0,
                                        format: p,
                                        valueFromForm: n.location,
                                        onChange: e => {
                                            L.change("location", e)
                                        },
                                        onPlaceSelected: f
                                    }), v === d.nX.KEYWORDS && (0, h.jsx)(r.k7, {
                                        type: "text",
                                        className: l.keywordsInput,
                                        id: "keywords",
                                        name: "keywords",
                                        placeholder: g.formatMessage({
                                            id: "LandingSearchForm.keywordsPlaceholder"
                                        })
                                    })]
                                }), x ? " " : (0, h.jsx)(r.$n, {
                                    className: t()({
                                        [l.searchIcon]: b,
                                        [l.searchBtn]: !b
                                    }),
                                    type: "submit",
                                    inProgress: o,
                                    children: (0, h.jsx)(c.A, {})
                                })]
                            })
                        }
                    })
                }))
        },
        36340: (e, n, a) => {
            a.d(n, {
                ER: () => o,
                ig: () => i,
                k4: () => t,
                kg: () => s
            });
            const s = "asc",
                o = "desc",
                t = 50,
                i = 200
        },
        79937: (e, n, a) => {
            a.r(n), a.d(n, {
                default: () => Je
            });
            var s = a(65043),
                o = a(57273),
                t = a.n(o),
                i = a(98139),
                r = a.n(i),
                l = a(86213),
                c = a(73682),
                d = a(63775),
                u = a(76732),
                h = a(92174),
                p = a(80137),
                m = a(32423),
                g = a(84539),
                b = (a(44356), a(65742));
            const _ = "Topbar_root__wssO9",
                x = "Topbar_rootBanner__BYBZ-",
                L = "Topbar_container__gG-i7",
                k = "Topbar_menu__yN9bh h5",
                v = "Topbar_searchMenu__Nfnhq h5",
                f = "Topbar_menuIcon__KIdaE",
                S = "Topbar_searchMenuIcon__K+PCq",
                j = "Topbar_notificationDot__Xn306",
                M = "Topbar_desktop__S+oY9",
                N = "Topbar_rootMenuIcon__REzxO",
                T = "Topbar_rootSearchIcon__rx5pt",
                P = "Topbar_modalContainer__BCkpI marketplaceModalInMobileBaseStyles",
                y = "Topbar_modalContainerSearchForm__vyy+y Topbar_modalContainer__BCkpI marketplaceModalInMobileBaseStyles",
                C = "Topbar_missingInformationModal__N8l+z marketplaceModalBaseStyles",
                w = "Topbar_genericError__lTCXp",
                I = "Topbar_genericErrorVisible__WEBNQ",
                F = "Topbar_genericErrorContent__gxp27",
                A = "Topbar_genericErrorText__t3WhT h5",
                D = "Topbar_banner__Gui2g",
                R = "Topbar_landingSearchForm__9fpl6";
            var B = a(70579);
            const O = e => {
                    const {
                        className: n,
                        rootClassName: a
                    } = e, s = r()(a || N, n);
                    return (0, B.jsx)("svg", {
                        className: s,
                        width: "18",
                        height: "12",
                        viewBox: "0 0 18 12",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: (0, B.jsxs)("g", {
                            fillRule: "evenodd",
                            children: [(0, B.jsx)("rect", {
                                width: "18",
                                height: "2",
                                rx: "1"
                            }), (0, B.jsx)("rect", {
                                y: "5",
                                width: "18",
                                height: "2",
                                rx: "1"
                            }), (0, B.jsx)("rect", {
                                y: "10",
                                width: "18",
                                height: "2",
                                rx: "1"
                            })]
                        })
                    })
                },
                W = e => {
                    const {
                        className: n,
                        rootClassName: a
                    } = e, s = r()(a || T, n);
                    return (0, B.jsx)("svg", {
                        className: s,
                        width: "18",
                        height: "18",
                        viewBox: "0 0 18 18",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: (0, B.jsxs)("g", {
                            transform: "matrix(-1 0 0 1 17 1)",
                            strokeWidth: "2",
                            fill: "none",
                            fillRule: "evenodd",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [(0, B.jsx)("path", {
                                d: "M11.733 11.733l3.727 3.727"
                            }), (0, B.jsx)("circle", {
                                cx: "6.4",
                                cy: "6.4",
                                r: "6.4"
                            })]
                        })
                    })
                };
            var E = a(77775);
            const G = {
                    mobileInputRoot: "TopbarSearchForm_mobileInputRoot__C5pxr",
                    desktopInputRoot: "TopbarSearchForm_desktopInputRoot__tetYe",
                    mobileIcon: "TopbarSearchForm_mobileIcon__sd-do",
                    fontInput: "TopbarSearchForm_fontInput__BeZNV",
                    mobileInput: "TopbarSearchForm_mobileInput__3qVZO TopbarSearchForm_fontInput__BeZNV",
                    desktopIcon: "TopbarSearchForm_desktopIcon__TQhWD",
                    desktopInput: "TopbarSearchForm_desktopInput__XDF+Y p",
                    mobilePredictions: "TopbarSearchForm_mobilePredictions__L3nn6",
                    mobilePredictionsAttribution: "TopbarSearchForm_mobilePredictionsAttribution__7--G0",
                    desktopPredictions: "TopbarSearchForm_desktopPredictions__FQnec",
                    keywordSearchWrapper: "TopbarSearchForm_keywordSearchWrapper__MmyaI",
                    searchSubmit: "TopbarSearchForm_searchSubmit__QEP-B",
                    iconSvgGroup: "TopbarSearchForm_iconSvgGroup__ZgSSG",
                    icon: "TopbarSearchForm_icon__gYZqt",
                    iconSvg: "TopbarSearchForm_iconSvg__MDG3u"
                },
                U = () => (0, B.jsx)("svg", {
                    className: G.iconSvg,
                    width: "21",
                    height: "22",
                    viewBox: "0 0 21 22",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, B.jsxs)("g", {
                        className: G.iconSvgGroup,
                        transform: "matrix(-1 0 0 1 20 1)",
                        strokeWidth: "2",
                        fill: "none",
                        fillRule: "evenodd",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [(0, B.jsx)("path", {
                            d: "M13 14l5.241 5.241"
                        }), (0, B.jsx)("circle", {
                            cx: "7.5",
                            cy: "7.5",
                            r: "7.5"
                        })]
                    })
                });
            var V = a(77344);
            const H = e => e,
                $ = e => {
                    const {
                        keywordSearchWrapperClasses: n,
                        iconClass: a,
                        intl: s,
                        isMobile: o,
                        inputRef: t
                    } = e;
                    return (0, B.jsxs)("div", {
                        className: n,
                        children: [(0, B.jsx)("button", {
                            className: G.searchSubmit,
                            children: (0, B.jsx)("div", {
                                className: a,
                                children: (0, B.jsx)(U, {})
                            })
                        }), (0, B.jsx)(E.D0, {
                            name: "keywords",
                            render: e => {
                                let {
                                    input: n,
                                    meta: a
                                } = e;
                                return (0, B.jsx)("input", {
                                    className: o ? G.mobileInput : G.desktopInput,
                                    ...n,
                                    id: o ? "keyword-search-mobile" : "keyword-search",
                                    "data-testid": o ? "keyword-search-mobile" : "keyword-search",
                                    ref: t,
                                    type: "text",
                                    placeholder: s.formatMessage({
                                        id: "TopbarSearchForm.keywordPlaceholder"
                                    }),
                                    autoComplete: "off",
                                    value: n.value || ""
                                })
                            }
                        })]
                    })
                },
                X = e => {
                    const {
                        desktopInputRootClass: n,
                        intl: a,
                        isMobile: s,
                        inputRef: o,
                        onLocationChange: t
                    } = e;
                    return (0, B.jsx)(E.D0, {
                        name: "location",
                        format: H,
                        render: e => {
                            let {
                                input: i,
                                meta: r
                            } = e;
                            const {
                                onChange: l,
                                ...c
                            } = i;
                            return (0, B.jsx)(b.eN, {
                                className: s ? G.mobileInputRoot : n,
                                iconClassName: s ? G.mobileIcon : G.desktopIcon,
                                inputClassName: s ? G.mobileInput : G.desktopInput,
                                predictionsClassName: s ? G.mobilePredictions : G.desktopPredictions,
                                predictionsAttributionClassName: s ? G.mobilePredictionsAttribution : null,
                                placeholder: a.formatMessage({
                                    id: "TopbarSearchForm.locationPlaceholder"
                                }),
                                closeOnBlur: !s,
                                inputRef: o,
                                input: { ...c,
                                    onChange: e => {
                                        l(e), t(e)
                                    }
                                },
                                meta: r
                            })
                        }
                    })
                };
            class z extends s.Component {
                constructor(e) {
                    super(e), this.state = {
                        searchType: e.appConfig.search.mainSearch === V.nX.KEYWORDS ? V.nX.KEYWORDS : V.nX.LOCATION,
                        submitInProgress: !1
                    }, this.submitCalledRef = s.createRef(), this.submitCalledRef.current = !1, this.onChange = this.onChange.bind(this), this.onSubmit = this.onSubmit.bind(this), this.handleSearchTypeChange = this.handleSearchTypeChange.bind(this), this.searchInput = null, this.setSearchInputRef = e => {
                        this.searchInput = e
                    }
                }
                handleSearchTypeChange(e) {
                    this.setState({
                        searchType: e.target.value
                    })
                }
                onChange(e) {
                    const {
                        onSubmit: n
                    } = this.props, {
                        searchType: a
                    } = this.state;
                    var s;
                    a === V.nX.LOCATION && e.selectedPlace && (n({
                        location: e
                    }), null === (s = this.searchInput) || void 0 === s || s.blur())
                }
                onSubmit(e) {
                    const {
                        onSubmit: n
                    } = this.props, {
                        searchType: a
                    } = this.state;
                    var s;
                    "keywords" === a && (n({
                        keywords: e.keywords
                    }), null === (s = this.searchInput) || void 0 === s || s.blur())
                }
                render() {
                    const {
                        rootClassName: e,
                        className: n,
                        desktopInputRoot: a,
                        intl: s,
                        isMobile: o,
                        routeConfiguration: t
                    } = this.props, {
                        searchType: i,
                        submitInProgress: l
                    } = this.state, c = r()(e, n), d = a || G.desktopInputRoot, u = r()(G.keywordSearchWrapper, o ? G.mobileInputRoot : d);
                    return (0, B.jsx)(E.lV, {
                        onSubmit: this.onSubmit,
                        initialValues: {
                            keywords: "",
                            location: null
                        },
                        render: e => {
                            const {
                                handleSubmit: n
                            } = e, a = i === V.nX.KEYWORDS ? n : e => e.preventDefault();
                            return (0, B.jsxs)(b.lV, {
                                className: c,
                                onSubmit: a,
                                enforcePagePreloadFor: "SearchPage",
                                children: [(0, B.jsx)("div", {
                                    className: G.searchTypeWrapper,
                                    children: (0, B.jsxs)("select", {
                                        value: i,
                                        onChange: this.handleSearchTypeChange,
                                        className: G.searchTypeSelect,
                                        "aria-label": s.formatMessage({
                                            id: "TopbarSearchForm.searchTypeLabel"
                                        }),
                                        disabled: l,
                                        children: [(0, B.jsx)("option", {
                                            value: V.nX.LOCATION,
                                            children: s.formatMessage({
                                                id: "TopbarSearchForm.locationOption"
                                            })
                                        }), (0, B.jsx)("option", {
                                            value: V.nX.KEYWORDS,
                                            children: s.formatMessage({
                                                id: "TopbarSearchForm.keywordsOption"
                                            })
                                        })]
                                    })
                                }), i === V.nX.KEYWORDS ? (0, B.jsx)($, {
                                    keywordSearchWrapperClasses: u,
                                    iconClass: r()(o ? G.mobileIcon : G.desktopIcon || G.icon),
                                    intl: s,
                                    isMobile: o,
                                    inputRef: this.setSearchInputRef
                                }) : (0, B.jsx)(X, {
                                    desktopInputRootClass: d,
                                    intl: s,
                                    isMobile: o,
                                    inputRef: this.setSearchInputRef,
                                    onLocationChange: this.onChange
                                })]
                            })
                        }
                    })
                }
            }
            z.defaultProps = {
                rootClassName: null,
                className: null,
                desktopInputRoot: null,
                isMobile: !1,
                boatLength: null
            };
            (0, h.j4)(z);
            var Y = a(65173),
                q = a.n(Y),
                K = a(67021),
                Z = a(41233);
            const Q = {
                    root: "TopbarMobileMenu_root__qrbRx",
                    content: "TopbarMobileMenu_content__jVJpw",
                    authBtns: "TopbarMobileMenu_authBtns__yo6nz",
                    accountLinksWrapper: "TopbarMobileMenu_accountLinksWrapper__+i9kc",
                    customLinksWrapper: "TopbarMobileMenu_customLinksWrapper__FYtrM",
                    footer: "TopbarMobileMenu_footer__PJchB",
                    avatar: "TopbarMobileMenu_avatar__QS-eb",
                    greeting: "TopbarMobileMenu_greeting__-TcjT h4",
                    logoutButton: "TopbarMobileMenu_logoutButton__0FF18",
                    inbox: "TopbarMobileMenu_inbox__icwPk p",
                    navigationLink: "TopbarMobileMenu_navigationLink__KgTI3 p",
                    currentPageLink: "TopbarMobileMenu_currentPageLink__3TI-v",
                    notificationBadge: "TopbarMobileMenu_notificationBadge__hdECU",
                    createNewListingLink: "TopbarMobileMenu_createNewListingLink__mTfK2 buttonPrimary",
                    authenticationGreeting: "TopbarMobileMenu_authenticationGreeting__pnkzi h1",
                    authenticationLinks: "TopbarMobileMenu_authenticationLinks__RzbIJ",
                    signupLink: "TopbarMobileMenu_signupLink__cVbd9 blueBtn",
                    loginLink: "TopbarMobileMenu_loginLink__IUi8e buttonBorder",
                    currentPage: "TopbarMobileMenu_currentPage__b99jE",
                    spacer: "TopbarMobileMenu_spacer__itL-p"
                },
                J = e => {
                    let {
                        linkConfig: n,
                        currentPage: a
                    } = e;
                    const {
                        group: s,
                        text: o,
                        type: t,
                        href: i,
                        route: l
                    } = n;
                    if ("internal" === t && l) {
                        const {
                            name: e,
                            params: n,
                            to: s
                        } = l || {}, t = r()(Q.navigationLink, (e => {
                            var n, s;
                            const o = e => 0 === (null === a || void 0 === a ? void 0 : a.indexOf(e)),
                                t = a === e;
                            return r = null === l || void 0 === l || null === (n = l.params) || void 0 === n ? void 0 : n.pageId, o("CMSPage") && a === `${e}:${r}` || (i = null === l || void 0 === l || null === (s = l.params) || void 0 === s ? void 0 : s.tab, o("InboxPage") && a === `${e}:${i}`) || t ? Q.currentPage : null;
                            var i, r
                        })(e));
                        return (0, B.jsxs)(b.GF, {
                            name: e,
                            params: n,
                            to: s,
                            className: t,
                            children: [(0, B.jsx)("span", {
                                className: Q.menuItemBorder
                            }), o]
                        })
                    }
                    return (0, B.jsxs)(b.Gr, {
                        href: i,
                        className: Q.navigationLink,
                        children: [(0, B.jsx)("span", {
                            className: Q.menuItemBorder
                        }), o]
                    })
                },
                {
                    bool: ee,
                    func: ne,
                    number: ae,
                    string: se
                } = q(),
                oe = e => {
                    const {
                        isAuthenticated: n,
                        currentPage: a,
                        currentUserHasListings: s,
                        currentUser: o,
                        notificationCount: t,
                        customLinks: i,
                        onLogout: l,
                        hasCurrentUserPhoneNumber: c
                    } = e, d = (0, Z.vs)(o), u = i.map((e => (0, B.jsx)(J, {
                        linkConfig: e,
                        currentPage: a
                    }, e.text)));
                    if (!n) {
                        const e = (0, B.jsx)(b.GF, {
                                name: "SignupPage",
                                className: Q.signupLink,
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.signupLink"
                                })
                            }),
                            n = (0, B.jsx)(b.GF, {
                                name: "LoginPage",
                                className: Q.loginLink,
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.loginLink"
                                })
                            });
                        h.sA;
                        return (0, B.jsxs)("div", {
                            className: Q.root,
                            children: [(0, B.jsxs)("div", {
                                className: Q.content,
                                children: [(0, B.jsxs)("h1", {
                                    children: [" ", (0, B.jsx)(h.sA, {
                                        id: "TopbarMobileMenu.mobileMenuHeader"
                                    })]
                                }), (0, B.jsxs)("ul", {
                                    children: [(0, B.jsxs)("li", {
                                        children: [(0, B.jsx)(b.FI, {
                                            name: "checkCircle"
                                        }), (0, B.jsx)(h.sA, {
                                            id: "TopbarMobileMenu.mobileMenuLink1"
                                        })]
                                    }), (0, B.jsxs)("li", {
                                        children: [(0, B.jsx)(b.FI, {
                                            name: "checkCircle"
                                        }), (0, B.jsx)(h.sA, {
                                            id: "TopbarMobileMenu.mobileMenuLink2"
                                        })]
                                    }), (0, B.jsxs)("li", {
                                        children: [(0, B.jsx)(b.FI, {
                                            name: "checkCircle"
                                        }), (0, B.jsx)(h.sA, {
                                            id: "TopbarMobileMenu.mobileMenuLink3"
                                        })]
                                    })]
                                }), (0, B.jsxs)("div", {
                                    className: Q.authBtns,
                                    children: [n, " ", e]
                                }), (0, B.jsx)("div", {
                                    className: Q.customLinksWrapper,
                                    children: u
                                }), (0, B.jsx)("div", {
                                    className: Q.spacer
                                })]
                            }), (0, B.jsx)("div", {
                                className: Q.footer,
                                children: (0, B.jsx)(b.GF, {
                                    className: Q.createNewListingLink,
                                    name: "NewListingPage",
                                    children: (0, B.jsx)(h.sA, {
                                        id: "TopbarMobileMenu.newListingLink"
                                    })
                                })
                            })]
                        })
                    }
                    const p = t > 0 ? (0, B.jsx)(b.vd, {
                            className: Q.notificationBadge,
                            count: t
                        }) : null,
                        m = d.attributes.profile.firstName,
                        g = e => {
                            const n = "AccountSettingsPage" === e && K.px.includes(a),
                                s = 0 === (null === a || void 0 === a ? void 0 : a.indexOf("InboxPage")) && 0 === (null === e || void 0 === e ? void 0 : e.indexOf("InboxPage"));
                            return a === e || n || s ? Q.currentPage : null
                        };
                    return (0, B.jsxs)("div", {
                        className: Q.root,
                        children: [(0, B.jsx)(b.VF, {
                            className: Q.avatar,
                            user: o
                        }), (0, B.jsxs)("div", {
                            className: Q.content,
                            children: [(0, B.jsx)("span", {
                                className: Q.greeting,
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.greeting",
                                    values: {
                                        displayName: m
                                    }
                                })
                            }), (0, B.jsx)(b.bG, {
                                rootClassName: Q.logoutButton,
                                onClick: l,
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.logoutLink"
                                })
                            }), (0, B.jsx)(b.GF, {
                                className: r()(Q.navigationLink, g("LandingPage")),
                                name: "LandingPage",
                                children: "Home"
                            }), (0, B.jsxs)(b.GF, {
                                className: r()(Q.inbox, g("InboxPage")),
                                name: "InboxPage",
                                params: {
                                    tab: "orders"
                                },
                                children: [(0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.inboxLink"
                                }), p]
                            }), (0, B.jsx)(b.GF, {
                                className: r()(Q.navigationLink, g("ManageListingsPage")),
                                name: "ManageListingsPage",
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.yourListingsLink"
                                })
                            }), " ", (0, B.jsx)(b.GF, {
                                className: r()(Q.navigationLink, g("MyBoatPage")),
                                name: "MyBoatPage",
                                children: (0, B.jsx)(h.sA, {
                                    id: "UserNav.myBoatPage"
                                })
                            }), (0, B.jsx)(b.GF, {
                                className: r()(Q.navigationLink, g("ProfileSettingsPage")),
                                name: "ProfileSettingsPage",
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.profileSettingsLink"
                                })
                            }), (0, B.jsx)(b.GF, {
                                className: r()(Q.navigationLink, g("AccountSettingsPage")),
                                name: "AccountSettingsPage",
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.accountSettingsLink"
                                })
                            }), (0, B.jsx)("a", {
                                className: Q.navigationLink,
                                target: "_blank",
                                href: "https://www.onbuoy.com/help",
                                children: "Help & FAQs"
                            }), (0, B.jsx)("div", {
                                className: Q.spacer
                            })]
                        }), (0, B.jsx)("div", {
                            className: Q.footer,
                            children: (0, B.jsx)(b.GF, {
                                className: Q.createNewListingLink,
                                name: c ? "NewListingPage" : "ContactDetailsPage",
                                to: c ? null : {
                                    state: {
                                        phoneNumberRequiredBanner: !0
                                    }
                                },
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarMobileMenu.newListingLink"
                                })
                            })
                        })]
                    })
                };
            var te = a(97950);
            const ie = "PriorityLinks_priorityLinkWrapper__-J0Lm",
                re = "PriorityLinks_priorityLink__Wt84B",
                le = "PriorityLinks_highlight__rzoGh",
                ce = "PriorityLinks_priorityLinkLabel__dtwxY textSmall";
            var de = a(49239),
                ue = a(22166),
                he = a(92943);
            const pe = e => {
                    const n = (0, ue.d4)(he.as),
                        a = (0, de.cD)(n);
                    return (0, B.jsxs)("div", {
                        className: e.customLinksMenuClass,
                        children: [(0, B.jsx)(b.GF, {
                            name: "NewListingPage",
                            className: r()(re, le),
                            children: (0, B.jsx)("span", {
                                className: ce,
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarDesktop.createListing"
                                })
                            })
                        }), a ? (0, B.jsx)(b.GF, {
                            name: "DashboardPage",
                            params: {
                                tab: V.um.USER_ACTIONS
                            },
                            className: r()(re, le),
                            children: (0, B.jsx)("span", {
                                className: ce,
                                children: (0, B.jsx)(h.sA, {
                                    id: "TopbarDesktop.dashboard"
                                })
                            })
                        }) : null]
                    })
                },
                me = e => {
                    let {
                        linkConfig: n
                    } = e;
                    const {
                        text: a,
                        type: s,
                        href: o,
                        route: t,
                        highlight: i
                    } = n, l = r()(re, {
                        [le]: i
                    });
                    if ("internal" === s && t) {
                        const {
                            name: e,
                            params: n,
                            to: s
                        } = t || {};
                        return (0, B.jsx)(b.GF, {
                            name: e,
                            params: n,
                            to: s,
                            className: l,
                            children: (0, B.jsx)("span", {
                                className: ce,
                                children: a
                            })
                        })
                    }
                    return (0, B.jsx)(b.Gr, {
                        href: o,
                        className: l,
                        children: (0, B.jsx)("span", {
                            className: ce,
                            children: a
                        })
                    })
                },
                ge = e => {
                    var n, a;
                    const o = (0, s.useRef)(null);
                    (0, s.useEffect)((() => {
                        var n, a;
                        const s = null === (n = e.links) || void 0 === n || null === (a = n[0]) || void 0 === a ? void 0 : a.width;
                        if (o.current && !s) {
                            const n = [...o.current.childNodes];
                            let a = 0;
                            const s = e.links.reduce(((e, s, o) => {
                                const t = n[o].offsetWidth;
                                return a += t, [...e, { ...s,
                                    width: t,
                                    cumulatedWidth: a
                                }]
                            }), []);
                            e.setLinks(s)
                        }
                    }), [o]);
                    const {
                        links: t,
                        priorityLinks: i
                    } = e, r = "undefined" === typeof window, l = (null === t || void 0 === t || null === (n = t[0]) || void 0 === n ? void 0 : n.width) && (0 === i.length || (null === i || void 0 === i || null === (a = i[0]) || void 0 === a ? void 0 : a.width)), c = l ? {} : {
                        style: {
                            position: "absolute",
                            top: "-2000px",
                            left: "-2000px",
                            width: "100%",
                            height: "var(--topbarHeightDesktop)",
                            display: "flex",
                            flexDirection: "row"
                        }
                    }, d = l ? i : t;
                    return l || r ? (0, B.jsx)("div", {
                        className: ie,
                        ...c,
                        ref: o,
                        children: d.map((e => (0, B.jsx)(me, {
                            linkConfig: e
                        }, e.text)))
                    }) : te.createPortal((0, B.jsx)("div", {
                        className: ie,
                        ...c,
                        ref: o,
                        children: d.map((e => (0, B.jsx)(me, {
                            linkConfig: e
                        }, e.text)))
                    }), document.body)
                },
                be = "LinksMenu_currentPage__Tn3JB",
                _e = "LinksMenu_menuItemBorder__pPqY7",
                xe = "LinksMenu_linkMenuLabelWrapper__YxJUq",
                Le = "LinksMenu_linkMenuLabel__jMJTj",
                ke = "LinksMenu_linkMenuIsOpen__KQAWN",
                ve = "LinksMenu_arrowIcon__7Dsco",
                fe = "LinksMenu_linkMenuContent__7LfZi",
                Se = "LinksMenu_menuLink__6ImMz textSmall",
                je = e => {
                    let {
                        linkConfig: n,
                        currentPage: a
                    } = e;
                    const {
                        text: s,
                        type: o,
                        href: t,
                        route: i
                    } = n;
                    if ("internal" === o && i) {
                        const {
                            name: e,
                            params: n,
                            to: o
                        } = i || {}, t = r()(Se, (e => {
                            var n, s;
                            const o = e => 0 === (null === a || void 0 === a ? void 0 : a.indexOf(e)),
                                t = a === e;
                            return l = null === i || void 0 === i || null === (n = i.params) || void 0 === n ? void 0 : n.pageId, o("CMSPage") && a === `${e}:${l}` || (r = null === i || void 0 === i || null === (s = i.params) || void 0 === s ? void 0 : s.tab, o("InboxPage") && a === `${e}:${r}`) || t ? be : null;
                            var r, l
                        })(e));
                        return (0, B.jsxs)(b.GF, {
                            name: e,
                            params: n,
                            to: o,
                            className: t,
                            children: [(0, B.jsx)("span", {
                                className: _e
                            }), s]
                        })
                    }
                    return (0, B.jsxs)(b.Gr, {
                        href: t,
                        className: Se,
                        children: [(0, B.jsx)("span", {
                            className: _e
                        }), s]
                    })
                },
                Me = e => {
                    const n = (0, s.useRef)(null),
                        [a, o] = (0, s.useState)(!1),
                        {
                            width: t,
                            setWidth: i,
                            label: r
                        } = e;
                    (0, s.useEffect)((() => {
                        o(!0)
                    }), []), (0, s.useEffect)((() => {
                        a && n.current && !t && i(n.current.offsetWidth)
                    }), [a, n, t]);
                    const l = t ? {} : {
                        style: {
                            position: "absolute",
                            top: "-2000px",
                            left: "-2000px",
                            width: "auto",
                            height: "var(--topbarHeightDesktop)",
                            display: "flex",
                            flexDirection: "row"
                        }
                    };
                    return !t && a ? te.createPortal((0, B.jsx)("div", {
                        id: "measureMoreLabel",
                        className: Le,
                        ref: n,
                        ...l,
                        children: r
                    }), document.body) : null
                },
                Ne = e => {
                    let {
                        showMoreLabel: n,
                        isOpen: a,
                        intl: s
                    } = e;
                    return (0, B.jsxs)("span", {
                        className: xe,
                        children: [n ? s.formatMessage({
                            id: "TopbarDesktop.LinksMenu.more"
                        }) : s.formatMessage({
                            id: "TopbarDesktop.LinksMenu.all"
                        }), (0, B.jsx)(b.N1, {
                            direction: "down",
                            size: "small",
                            rootClassName: ve
                        })]
                    })
                },
                Te = e => {
                    const [n, a] = (0, s.useState)(!1), {
                        id: o,
                        currentPage: t,
                        links: i,
                        showMoreLabel: r,
                        moreLabelWidth: l,
                        setMoreLabelWidth: c,
                        intl: d
                    } = e, u = l ? l / 2 * -1 : 24;
                    return (0, B.jsxs)(B.Fragment, {
                        children: [(0, B.jsxs)(b.W1, {
                            id: o,
                            contentPlacementOffset: u,
                            contentPosition: "left",
                            isOpen: n,
                            onToggleActive: a,
                            children: [(0, B.jsx)(b.Wq, {
                                className: Le,
                                isOpenClassName: ke,
                                children: (0, B.jsx)(Ne, {
                                    showMoreLabel: r,
                                    isOpen: n,
                                    intl: d
                                })
                            }), (0, B.jsx)(b.rm, {
                                className: fe,
                                children: i.map(((e, n) => (0, B.jsx)(b.Dr, {
                                    children: (0, B.jsx)(je, {
                                        linkConfig: e,
                                        currentPage: t
                                    })
                                }, `${e.text}_${n}`)))
                            })]
                        }), (0, B.jsx)(Me, {
                            width: l,
                            setWidth: c,
                            label: (0, B.jsx)(Ne, {
                                showMoreLabel: !0,
                                intl: d
                            })
                        })]
                    })
                },
                Pe = "CustomLinksMenu_customLinksMenu__3IuWL",
                ye = "CustomLinksMenu_createListingLinkOnly__q62T+",
                Ce = e => ({
                    group: "primary",
                    text: e.formatMessage({
                        id: "TopbarDesktop.createListing"
                    }),
                    type: "internal",
                    route: {
                        name: "EditListingPage",
                        params: {
                            slug: "draft",
                            id: "00000000-0000-0000-0000-000000000000",
                            type: "new",
                            tab: "details"
                        }
                    },
                    highlight: !0
                }),
                we = (e, n, a) => {
                    var s;
                    const o = !(null === e || void 0 === e || null === (s = e[0]) || void 0 === s || !s.width) && a > 0,
                        t = !e.find((e => "primary" === e.group));
                    if (!o || t) return {
                        priorityLinks: [],
                        menuLinks: e
                    };
                    const i = e.reduce(((s, o, t) => {
                        var i;
                        const r = "primary" === o.group,
                            l = t === e.length - 1,
                            c = (null === (i = s.menuLinks) || void 0 === i ? void 0 : i.length) > 0,
                            d = l && !c ? o.cumulatedWidth <= n : o.cumulatedWidth + a <= n;
                        return r && d ? {
                            priorityLinks: [...s.priorityLinks, o],
                            menuLinks: s.menuLinks
                        } : {
                            priorityLinks: s.priorityLinks,
                            menuLinks: [...s.menuLinks, o]
                        }
                    }), {
                        priorityLinks: [],
                        menuLinks: []
                    });
                    return i
                },
                Ie = (e, n) => {
                    var a, s, o;
                    const t = (null !== e && void 0 !== e && null !== (a = e.parentNode) && void 0 !== a && a.childNodes ? Array.from(e.parentNode.childNodes).filter((n => n !== e)) : []).reduce(((e, n) => e + n.offsetWidth), 0),
                        i = null !== e && void 0 !== e && null !== (s = e.parentElement) && void 0 !== s && s.computedStyleMap ? e.parentElement.computedStyleMap() : null,
                        r = null === i || void 0 === i || null === (o = i.get("padding-right")) || void 0 === o ? void 0 : o.value;
                    return n - t - (null != r ? r : 24)
                },
                Fe = e => {
                    var n;
                    let {
                        currentPage: a,
                        customLinks: o = [],
                        hasClientSideContentReady: t,
                        intl: i
                    } = e;
                    const r = (0, s.useRef)(null),
                        l = (0, s.useRef)(null),
                        [c, d] = (0, s.useState)(!1),
                        [u, h] = (0, s.useState)(0),
                        [p, m] = (0, s.useState)([Ce(i), ...o]),
                        [g, b] = (0, s.useState)({
                            priorityLinks: p,
                            menuLinks: p,
                            containerWidth: 0
                        });
                    (0, s.useEffect)((() => {
                        d(!0)
                    }), []), (0, s.useEffect)((() => {
                        let e = null;
                        const n = document.body,
                            a = r.current;
                        return t && u > 0 && (l.current = new ResizeObserver((s => {
                            var o;
                            const t = null === a || void 0 === a || null === (o = a.parentNode) || void 0 === o ? void 0 : o.offsetWidth,
                                i = n.offsetWidth;
                            for (const r of s) {
                                const s = r.target === n;
                                if (s || !s && t !== i) {
                                    const n = Ie(a, i),
                                        s = we(p, n, u);
                                    e = window.requestAnimationFrame((() => {
                                        a && b({ ...s,
                                            containerWidth: n
                                        })
                                    }));
                                    break
                                }
                            }
                        })), a && (l.current.observe(n), l.current.observe(a))), () => {
                            var s, o;
                            n && (null === (s = l.current) || void 0 === s || s.unobserve(n));
                            a && (null === (o = l.current) || void 0 === o || o.unobserve(a));
                            e && window.cancelAnimationFrame(e)
                        }
                    }), [r, t, u, p]);
                    const {
                        priorityLinks: _,
                        menuLinks: x,
                        containerWidth: L
                    } = g;
                    if (0 === (null === o || void 0 === o ? void 0 : o.length)) return (0, B.jsx)(pe, {
                        customLinksMenuClass: ye
                    });
                    const k = c ? {
                            style: {
                                width: `${L}px`
                            }
                        } : {},
                        v = !(null === p || void 0 === p || null === (n = p[0]) || void 0 === n || !n.width),
                        f = (null === x || void 0 === x ? void 0 : x.length) > 0,
                        S = v && _.length > 0;
                    return (0, B.jsxs)("div", {
                        className: Pe,
                        ref: r,
                        ...k,
                        children: [(0, B.jsx)(ge, {
                            links: p,
                            priorityLinks: _,
                            setLinks: m
                        }), c && f ? (0, B.jsx)(Te, {
                            id: "linksMenu",
                            currentPage: a,
                            links: x,
                            showMoreLabel: S,
                            moreLabelWidth: u,
                            setMoreLabelWidth: h,
                            intl: i
                        }) : null]
                    })
                },
                Ae = {
                    root: "TopbarDesktop_root__73jS8",
                    topbarLink: "TopbarDesktop_topbarLink__NPYsn",
                    logoLink: "TopbarDesktop_logoLink__TNZZh",
                    searchLink: "TopbarDesktop_searchLink__2RMPA",
                    search: "TopbarDesktop_search__1FHG-",
                    takeAvailableSpace: "TopbarDesktop_takeAvailableSpace__q1wgo",
                    topbarSearchWithLeftPadding: "TopbarDesktop_topbarSearchWithLeftPadding__cqF9w",
                    createListingLink: "TopbarDesktop_createListingLink__AnSPc",
                    topbarDesktopLabel: "TopbarDesktop_topbarDesktopLabel__DPxCL textSmall",
                    createListing: "TopbarDesktop_createListing__V185O TopbarDesktop_topbarDesktopLabel__DPxCL textSmall",
                    inboxLink: "TopbarDesktop_inboxLink__F2dRz",
                    topbarLinkLabel: "TopbarDesktop_topbarLinkLabel__sRlcP textSmall",
                    notificationDot: "TopbarDesktop_notificationDot__a+kv3",
                    notificationPop: "TopbarDesktop_notificationPop__XjnlF",
                    profileMenu: "TopbarDesktop_profileMenu__HqftN",
                    profileMenuLabel: "TopbarDesktop_profileMenuLabel__5K1AS",
                    profileMenuIsOpen: "TopbarDesktop_profileMenuIsOpen__RCBVE",
                    avatar: "TopbarDesktop_avatar__zWMDy",
                    profileMenuContent: "TopbarDesktop_profileMenuContent__XE30R",
                    menuItemBorder: "TopbarDesktop_menuItemBorder__4g3XG",
                    menuLink: "TopbarDesktop_menuLink__FTX9K textSmall",
                    logoutButton: "TopbarDesktop_logoutButton__e5cEG",
                    currentPage: "TopbarDesktop_currentPage__QrbBN",
                    leftNav: "TopbarDesktop_leftNav__0k-uw",
                    rightNav: "TopbarDesktop_rightNav__3V6GC"
                };
            a(37379);
            const De = () => (0, B.jsx)(b.GF, {
                    name: "SignupPage",
                    className: Ae.topbarLink,
                    children: (0, B.jsx)("span", {
                        className: Ae.topbarLinkLabel,
                        children: (0, B.jsx)(h.sA, {
                            id: "TopbarDesktop.signup"
                        })
                    })
                }),
                Re = () => (0, B.jsx)(b.GF, {
                    name: "LoginPage",
                    className: Ae.topbarLink,
                    children: (0, B.jsx)("span", {
                        className: Ae.topbarLinkLabel,
                        children: (0, B.jsx)(h.sA, {
                            id: "TopbarDesktop.login"
                        })
                    })
                }),
                Be = e => {
                    let {
                        notificationCount: n,
                        currentUserHasListings: a
                    } = e;
                    const s = n > 0 ? (0, B.jsx)("div", {
                        className: Ae.notificationDot
                    }) : null;
                    return (0, B.jsx)(b.GF, {
                        className: Ae.topbarLink,
                        name: "InboxPage",
                        params: {
                            tab: "orders"
                        },
                        children: (0, B.jsxs)("span", {
                            className: Ae.topbarLinkLabel,
                            children: [(0, B.jsx)(h.sA, {
                                id: "TopbarDesktop.inbox"
                            }), s]
                        })
                    })
                },
                Oe = e => {
                    let {
                        currentPage: n,
                        currentUser: a,
                        onLogout: s,
                        currentUserHasListings: o
                    } = e;
                    const t = e => {
                        const a = "AccountSettingsPage" === e && K.px.includes(n);
                        return n === e || a ? Ae.currentPage : null
                    };
                    return (0, B.jsxs)(b.W1, {
                        className: Ae.profileMenu,
                        children: [(0, B.jsx)(b.Wq, {
                            className: Ae.profileMenuLabel,
                            isOpenClassName: Ae.profileMenuIsOpen,
                            children: (0, B.jsx)(b.eu, {
                                className: Ae.avatar,
                                user: a,
                                disableProfileLink: !0
                            })
                        }), (0, B.jsxs)(b.rm, {
                            className: Ae.profileMenuContent,
                            children: [(0, B.jsx)(b.Dr, {
                                children: o && (0, B.jsxs)(b.GF, {
                                    className: r()(Ae.menuLink, t("ManageListingsPage")),
                                    name: "ManageListingsPage",
                                    children: [(0, B.jsx)("span", {
                                        className: Ae.menuItemBorder
                                    }), (0, B.jsx)(h.sA, {
                                        id: "TopbarDesktop.yourListingsLink"
                                    })]
                                })
                            }, "ManageListingsPage"), (0, B.jsx)(b.Dr, {
                                children: (0, B.jsxs)(b.GF, {
                                    className: r()(Ae.menuLink, t("ProfileSettingsPage")),
                                    name: "ProfileSettingsPage",
                                    children: [(0, B.jsx)("span", {
                                        className: Ae.menuItemBorder
                                    }), (0, B.jsx)(h.sA, {
                                        id: "TopbarDesktop.profileSettingsLink"
                                    })]
                                })
                            }, "ProfileSettingsPage"), (0, B.jsx)(b.Dr, {
                                children: (0, B.jsxs)(b.GF, {
                                    className: r()(Ae.menuLink, t("MyBoatPage")),
                                    name: "MyBoatPage",
                                    children: [(0, B.jsx)("span", {
                                        className: Ae.menuItemBorder
                                    }), (0, B.jsx)(h.sA, {
                                        id: "TopbarDesktop.myBoatPageLink"
                                    })]
                                })
                            }, "MyBoatPage"), (0, B.jsx)(b.Dr, {
                                children: (0, B.jsxs)(b.GF, {
                                    className: r()(Ae.menuLink, t("AccountSettingsPage")),
                                    name: "AccountSettingsPage",
                                    children: [(0, B.jsx)("span", {
                                        className: Ae.menuItemBorder
                                    }), (0, B.jsx)(h.sA, {
                                        id: "TopbarDesktop.accountSettingsLink"
                                    })]
                                })
                            }, "AccountSettingsPage"), (0, B.jsx)(b.Dr, {
                                children: (0, B.jsxs)(b.bG, {
                                    rootClassName: Ae.logoutButton,
                                    onClick: s,
                                    children: [(0, B.jsx)("span", {
                                        className: Ae.menuItemBorder
                                    }), (0, B.jsx)(h.sA, {
                                        id: "TopbarDesktop.logout"
                                    })]
                                })
                            }, "logout")]
                        })]
                    })
                },
                We = e => {
                    var n;
                    const {
                        className: a,
                        config: o,
                        customLinks: t,
                        currentUser: i,
                        currentPage: l,
                        rootClassName: c,
                        currentUserHasListings: d,
                        notificationCount: u,
                        intl: p,
                        isAuthenticated: m,
                        onLogout: g,
                        onSearchSubmit: _,
                        initialSearchFormValues: x
                    } = e, [L, k] = (0, s.useState)(!1);
                    (0, ue.wA)();
                    (0, s.useEffect)((() => {
                        k(!0)
                    }), []);
                    const v = o.marketplaceName,
                        f = L && m,
                        S = m || !L,
                        j = (null == t || (null === t || void 0 === t || t.length), r()(c || Ae.root, a)),
                        M = f ? (0, B.jsx)(Be, {
                            notificationCount: u,
                            currentUserHasListings: d
                        }) : null,
                        N = f ? (0, B.jsx)(Oe, {
                            currentPage: l,
                            currentUser: i,
                            onLogout: g,
                            currentUserHasListings: d
                        }) : null,
                        T = S ? null : (0, B.jsx)(De, {}),
                        P = S ? null : (0, B.jsx)(Re, {}),
                        y = S && d ? (0, B.jsx)(b.GF, {
                            className: r()(Ae.topbarLink, Ae.createAListing),
                            name: "ManageListingsPage",
                            children: (0, B.jsx)(h.sA, {
                                id: "TopbarDesktop.yourListingsLink"
                            })
                        }) : null;
                    return (0, B.jsxs)("nav", {
                        className: j,
                        children: [(0, B.jsx)(b.lh, {
                            className: Ae.logoLink,
                            layout: "desktop",
                            alt: p.formatMessage({
                                id: "TopbarDesktop.logo"
                            }, {
                                marketplaceName: v
                            }),
                            linkToExternalSite: null === o || void 0 === o || null === (n = o.topbar) || void 0 === n ? void 0 : n.logoLink
                        }), (0, B.jsxs)("div", {
                            className: Ae.rightNav,
                            children: [(0, B.jsx)(Fe, {
                                currentPage: l,
                                customLinks: t,
                                intl: p,
                                hasClientSideContentReady: f || !S,
                                isAuthenticatedOrJustHydrated: S
                            }), y, M, N, T, P]
                        })]
                    })
                };
            var Ee = a(83120),
                Ge = a(36340),
                Ue = a(55346),
                Ve = a(16798);
            const {
                LatLng: He,
                LatLngBounds: $e
            } = Ue.gK, Xe = (e, n) => {
                const {
                    history: a,
                    location: s
                } = e, {
                    pathname: o,
                    search: t,
                    state: i
                } = s, r = `?${(0,m.As)({[n]:"open",...(0,m.qg)(t)})}`;
                a.push(`${o}${r}`, i)
            }, ze = (e, n) => {
                const {
                    history: a,
                    location: s
                } = e, {
                    pathname: o,
                    search: i,
                    state: r
                } = s, l = t()((0, m.qg)(i), ((e, a) => a !== n)), c = (0, m.As)(l), d = c ? `?${c}` : "";
                a.push(`${o}${d}`, r)
            }, Ye = e => "primary" === e.group, qe = e => "secondary" === e.group, Ke = (e, n) => {
                const a = Ye(e) && qe(n),
                    s = qe(e) && Ye(n);
                return a ? -1 : s ? 1 : 0
            }, Ze = e => {
                const {
                    show: n
                } = e, a = r()(w, {
                    [I]: n
                });
                return (0, B.jsx)("div", {
                    className: a,
                    children: (0, B.jsx)("div", {
                        className: F,
                        children: (0, B.jsx)("p", {
                            className: A,
                            children: (0, B.jsx)(h.sA, {
                                id: "Topbar.genericError"
                            })
                        })
                    })
                })
            };
            class Qe extends s.Component {
                constructor(e) {
                    super(e), this.submitCalledRef = s.createRef(), this.submitCalledRef.current = !1, this.state = {
                        submitInProgress: !1,
                        viewport: "undefined" !== typeof window ? {
                            width: window.innerWidth,
                            height: window.innerHeight
                        } : {
                            width: 0,
                            height: 0
                        }
                    }, this.handleResize = this.handleResize.bind(this), this.handleMobileMenuOpen = this.handleMobileMenuOpen.bind(this), this.handleMobileMenuClose = this.handleMobileMenuClose.bind(this), this.handleMobileSearchOpen = this.handleMobileSearchOpen.bind(this), this.handleMobileSearchClose = this.handleMobileSearchClose.bind(this), this.handleSubmit = this.handleSubmit.bind(this), this.handleLogout = this.handleLogout.bind(this)
                }
                componentDidMount() {
                    "undefined" !== typeof window && window.addEventListener("resize", this.handleResize)
                }
                componentWillUnmount() {
                    "undefined" !== typeof window && window.removeEventListener("resize", this.handleResize)
                }
                handleResize() {
                    this.setState({
                        viewport: {
                            width: window.innerWidth,
                            height: window.innerHeight
                        }
                    })
                }
                handleMobileMenuOpen() {
                    Xe(this.props, "mobilemenu")
                }
                handleMobileMenuClose() {
                    ze(this.props, "mobilemenu")
                }
                handleMobileSearchOpen() {
                    Xe(this.props, "mobilesearch")
                }
                handleMobileSearchClose() {
                    ze(this.props, "mobilesearch")
                }
                async handleSubmit(e) {
                    const {
                        history: n,
                        routeConfiguration: a,
                        currentUser: s
                    } = this.props;
                    if (this.submitCalledRef.current) return;
                    this.submitCalledRef.current = !0, this.setState({
                        submitInProgress: !0
                    });
                    const o = (0, Ee.Qb)(s),
                        t = null === o || void 0 === o ? void 0 : o.length;
                    try {
                        const {
                            searchType: s = "",
                            keywords: o = "",
                            location: r = {}
                        } = e, {
                            search: c = "",
                            selectedPlace: d = {}
                        } = r, {
                            bounds: u
                        } = d || {};
                        let h = {};
                        if (s === V.nX.KEYWORDS) h.keywords = o;
                        else {
                            let e = c,
                                n = u;
                            if (!n) try {
                                const {
                                    city: a,
                                    latitude: s,
                                    longitude: o
                                } = (await l.A.get("https://ipapi.co/json")).data;
                                e = a || e, n = new $e(new He(s + .01, o + .01), new He(s - .01, o - .01))
                            } catch (i) {
                                console.error("Geolocation fallback failed:", i)
                            }
                            n && (h.bounds = n)
                        }
                        t && (h.pub_maxBoatSize = `${Math.round(t)},${Ge.ig}`);
                        const p = (0, g.__)("SearchPage", a, {}, h);
                        n.push(p, {
                            searchType: s
                        })
                    } finally {
                        this.submitCalledRef.current = !1, this.setState({
                            submitInProgress: !1
                        })
                    }
                }
                handleLogout() {
                    const {
                        onLogout: e,
                        history: n,
                        routeConfiguration: a
                    } = this.props;
                    e().then((() => {
                        const e = (0, g.pL)("LandingPage", a);
                        c.A.dev ? n.push(e) : "undefined" !== typeof window && (window.location = e), console.log("logged out")
                    }))
                }
                render() {
                    var e, n, a, s, o, t, i, l;
                    const {
                        className: c,
                        rootClassName: d,
                        desktopClassName: u,
                        mobileRootClassName: h,
                        mobileClassName: N,
                        isAuthenticated: T,
                        authScopes: w,
                        authInProgress: I,
                        currentUser: F,
                        currentUserHasListings: A,
                        currentUserHasOrders: E,
                        currentPage: G,
                        notificationCount: U,
                        intl: H,
                        location: $,
                        onManageDisableScrolling: X,
                        onResendVerificationEmail: z,
                        sendVerificationEmailInProgress: Y,
                        sendVerificationEmailError: q,
                        showGenericError: K,
                        config: Z,
                        bannerAsset: Q,
                        routeConfiguration: J
                    } = this.props, ee = !(null === F || void 0 === F || !F.id) && !(null === (e = (0, Ee.sE)(F)) || void 0 === e || !e.phoneNumber), ne = "/" === (null === $ || void 0 === $ ? void 0 : $.pathname), {
                        mobilemenu: ae,
                        mobilesearch: se,
                        keywords: te,
                        address: ie,
                        origin: re,
                        bounds: le
                    } = (0, m.qg)($.search, {
                        latlng: ["origin"],
                        latlngBounds: ["bounds"]
                    }), ce = (e => (Array.isArray(e) ? e : []).sort(Ke))(null === (n = Z.topbar) || void 0 === n ? void 0 : n.customLinks), de = ((e, n) => (Array.isArray(e) ? e : []).map((e => {
                        const {
                            type: a,
                            href: s
                        } = e;
                        if ("internal" === a || "/" === s.charAt(0)) {
                            const a = new URL("http://my.marketplace.com" + s),
                                t = (0, g.WN)(a.pathname, n);
                            if (t.length > 0) {
                                var o;
                                const n = t[0],
                                    s = {
                                        search: a.search,
                                        hash: a.hash
                                    };
                                return { ...e,
                                    route: {
                                        name: null === (o = n.route) || void 0 === o ? void 0 : o.name,
                                        params: n.params,
                                        to: s
                                    }
                                }
                            }
                        }
                        return e
                    })))(ce, J), ue = G || ((e, n) => {
                        const a = (0, g.WN)(e.pathname, n);
                        if (a.length > 0) {
                            var s;
                            const e = a[0],
                                n = (e => {
                                    var n, a;
                                    return "CMSPage" === (null === (n = e.route) || void 0 === n ? void 0 : n.name) ? `CMSPage:${null===(a=e.params)||void 0===a?void 0:a.pageId}` : null
                                })(e),
                                o = (e => {
                                    var n, a;
                                    return "InboxPage" === (null === (n = e.route) || void 0 === n ? void 0 : n.name) ? `InboxPage:${null===(a=e.params)||void 0===a?void 0:a.tab}` : null
                                })(e);
                            return n || o || `${null===(s=e.route)||void 0===s?void 0:s.name}`
                        }
                    })($, J), he = U > 0 ? (0, B.jsx)("div", {
                        className: j
                    }) : null, pe = !("undefined" !== typeof window && (null === (a = window) || void 0 === a ? void 0 : a.matchMedia)) || (null === (s = window.matchMedia("(max-width: 1024px)")) || void 0 === s ? void 0 : s.matches), me = pe && "open" === ae, ge = pe && "open" === se, be = (0, B.jsx)(oe, {
                        isAuthenticated: T,
                        currentUserHasListings: A,
                        currentUser: F,
                        onLogout: this.handleLogout,
                        notificationCount: U,
                        hasCurrentUserPhoneNumber: ee,
                        currentPage: ue,
                        customLinks: de
                    }), _e = (() => {
                        if ((0, p.Ej)(Z)) return {
                            keywords: te
                        };
                        return {
                            location: ((0, p.fC)(Z) ? ie && re && le : ie && le) ? {
                                search: ie,
                                selectedPlace: {
                                    address: ie,
                                    origin: re,
                                    bounds: le
                                }
                            } : null
                        }
                    })(), xe = "banner-on" === (null === Q || void 0 === Q ? void 0 : Q.sectionId) && ne, Le = r()(d || xe ? x : _, c);
                    return (0, B.jsxs)("div", {
                        className: Le,
                        children: [xe ? (0, B.jsxs)("div", {
                            className: D,
                            children: [null === Q || void 0 === Q || null === (o = Q.title) || void 0 === o ? void 0 : o.content, " ", null !== Q && void 0 !== Q && Q.callToAction ? (0, B.jsx)(b.Gr, {
                                href: null === Q || void 0 === Q || null === (t = Q.callToAction) || void 0 === t ? void 0 : t.href,
                                children: null === Q || void 0 === Q || null === (i = Q.callToAction) || void 0 === i ? void 0 : i.content
                            }) : null]
                        }) : null, (0, B.jsx)(b.R6, {
                            isAuthenticated: T,
                            authScopes: w,
                            currentUser: F,
                            onLogout: this.handleLogout,
                            currentPage: ue
                        }), (0, B.jsxs)("div", {
                            className: r()(h || L, N),
                            children: [(0, B.jsxs)(b.$n, {
                                rootClassName: k,
                                onClick: this.handleMobileMenuOpen,
                                title: H.formatMessage({
                                    id: "Topbar.menuIcon"
                                }),
                                children: [(0, B.jsx)(O, {
                                    className: f
                                }), he]
                            }), (0, B.jsx)(b.lh, {
                                layout: "mobile",
                                alt: H.formatMessage({
                                    id: "Topbar.logoIcon"
                                }),
                                linkToExternalSite: null === Z || void 0 === Z || null === (l = Z.topbar) || void 0 === l ? void 0 : l.logoLink
                            }), (0, B.jsx)(b.$n, {
                                rootClassName: v,
                                onClick: this.handleMobileSearchOpen,
                                title: H.formatMessage({
                                    id: "Topbar.searchIcon"
                                }),
                                children: (0, B.jsx)(W, {
                                    className: S
                                })
                            })]
                        }), (0, B.jsx)("div", {
                            className: M,
                            children: (0, B.jsx)(We, {
                                className: u,
                                currentUserHasListings: A,
                                currentUser: F,
                                currentPage: ue,
                                initialSearchFormValues: _e,
                                intl: H,
                                isAuthenticated: T,
                                notificationCount: U,
                                onLogout: this.handleLogout,
                                onSearchSubmit: this.handleSubmit,
                                config: Z,
                                hasCurrentUserPhoneNumber: ee,
                                customLinks: de
                            })
                        }), (0, B.jsx)(b.aF, {
                            id: "TopbarMobileMenu",
                            containerClassName: P,
                            isOpen: me,
                            onClose: this.handleMobileMenuClose,
                            usePortal: !0,
                            onManageDisableScrolling: X,
                            children: I ? null : be
                        }), (0, B.jsx)(b.aF, {
                            id: "TopbarMobileSearch",
                            containerClassName: y,
                            isOpen: ge,
                            onClose: this.handleMobileSearchClose,
                            usePortal: !0,
                            onManageDisableScrolling: X,
                            children: (0, B.jsx)(Ve.A, {
                                initialValues: {
                                    searchType: V.nX.LOCATION
                                },
                                rootClassName: R,
                                onSubmit: this.handleSubmit,
                                submitInProgress: this.state.submitInProgress,
                                intl: H,
                                viewport: this.state.viewport,
                                isMobileSearch: !0
                            })
                        }), (0, B.jsx)(b.iM, {
                            id: "MissingInformationReminder",
                            containerClassName: C,
                            currentUser: F,
                            currentUserHasListings: A,
                            currentUserHasOrders: E,
                            location: $,
                            onManageDisableScrolling: X,
                            onResendVerificationEmail: z,
                            sendVerificationEmailInProgress: Y,
                            sendVerificationEmailError: q
                        }), (0, B.jsx)(Ze, {
                            show: K
                        })]
                    })
                }
            }
            Qe.defaultProps = {
                className: null,
                rootClassName: null,
                desktopClassName: null,
                mobileRootClassName: null,
                mobileClassName: null,
                notificationCount: 0,
                currentUser: null,
                currentUserHasOrders: null,
                currentPage: null,
                sendVerificationEmailError: null,
                authScopes: []
            };
            const Je = e => {
                const n = (0, d._r)(),
                    a = (0, u.Z6)(),
                    s = (0, h.tz)();
                return (0, B.jsx)(Qe, {
                    config: n,
                    routeConfiguration: a,
                    intl: s,
                    ...e
                })
            }
        }
    }
]);
//# sourceMappingURL=Topbar.0ecce9b2.chunk.js.map