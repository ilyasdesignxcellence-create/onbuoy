"use strict";
(self.__LOADABLE_LOADED_CHUNKS__ = self.__LOADABLE_LOADED_CHUNKS__ || []).push([
    [7525], {
        6241: (e, i, s) => {
            s.d(i, {
                A: () => o
            });
            s(65043);
            var n = s(49239),
                t = s(81942),
                a = s(70579);
            const o = e => {
                var i, s;
                const {
                    title: o,
                    publicData: r,
                    listingConfig: l
                } = e, d = null === r || void 0 === r ? void 0 : r.category, c = (0, n.ut)(null === l || void 0 === l ? void 0 : l.listingFields) && (null === l || void 0 === l || null === (i = l.listingFields) || void 0 === i || null === (s = i.find((e => "category" === e.key))) || void 0 === s ? void 0 : s.enumOptions), u = d && (0, n.ut)(c) && (null === c || void 0 === c ? void 0 : c.find((e => (null === e || void 0 === e ? void 0 : e.option) === d)));
                return (0, a.jsx)("div", {
                    className: t.A.sectionText,
                    children: (0, a.jsx)("div", {
                        className: t.A.listingHead,
                        children: (0, a.jsxs)("div", {
                            className: t.A.leftInfo,
                            children: [o, (0, a.jsxs)("div", {
                                className: t.A.otherinfo,
                                children: [(0, a.jsxs)("span", {
                                    children: ["Category : ", null === u || void 0 === u ? void 0 : u.label]
                                }), (0, a.jsxs)("span", {
                                    children: ["Nearest body of water : ", null === r || void 0 === r ? void 0 : r.nearestBodyOfWater]
                                })]
                            })]
                        })
                    })
                })
            }
        },
        18505: (e, i, s) => {
            s.d(i, {
                A: () => c
            });
            s(65043);
            var n = s(92174),
                t = s(68870),
                a = s(65742),
                o = s(61412),
                r = s(80270),
                l = s(81942),
                d = s(70579);
            const c = e => {
                var i, s;
                const {
                    title: c,
                    listing: u,
                    authorDisplayName: g,
                    onContactUser: m,
                    isInquiryModalOpen: p,
                    onCloseInquiryModal: v,
                    sendInquiryError: h,
                    sendInquiryInProgress: x,
                    onSubmitInquiry: A,
                    currentUser: j,
                    onManageDisableScrolling: b
                } = e;
                if (!u.author) return null;
                const f = (null === u || void 0 === u || null === (i = u.attributes) || void 0 === i || null === (s = i.publicData) || void 0 === s ? void 0 : s.transactionProcessAlias) || "",
                    y = (0, t.GN)(f.split("/")[0]) === t.Gd;
                return (0, d.jsxs)("section", {
                    id: "author",
                    className: l.A.sectionAuthor,
                    children: [(0, d.jsx)(a.DZ, {
                        as: "h2",
                        rootClassName: l.A.sectionHeadingWithExtraMargin,
                        children: (0, d.jsx)(n.sA, {
                            id: "ListingPage.aboutProviderTitle"
                        })
                    }), (0, d.jsx)(o.A, {
                        user: u.author,
                        currentUser: j,
                        onContactUser: m,
                        showContact: !y
                    }), (0, d.jsx)(a.aF, {
                        id: "ListingPage.inquiry",
                        contentClassName: l.A.inquiryModalContent,
                        isOpen: p,
                        onClose: v,
                        usePortal: !0,
                        onManageDisableScrolling: b,
                        children: (0, d.jsx)(r.A, {
                            className: l.A.inquiryForm,
                            submitButtonWrapperClassName: l.A.inquirySubmitButtonWrapper,
                            listingTitle: c,
                            authorDisplayName: g,
                            sendInquiryError: h,
                            onSubmit: A,
                            inProgress: x
                        })
                    })]
                })
            }
        },
        39935: (e, i, s) => {
            s.d(i, {
                $U: () => b,
                AV: () => L,
                I2: () => A,
                M: () => y,
                Qb: () => j,
                Wf: () => v,
                ZI: () => x,
                eD: () => h
            });
            s(65043);
            var n = s(92174),
                t = s(55346),
                a = s(84539),
                o = s(61254),
                r = s(2376),
                l = s(26297),
                d = s(32423),
                c = s(65742),
                u = s(73701),
                g = s(81942),
                m = s(70579);
            const {
                UUID: p
            } = t.gK, v = (e, i, s) => {
                if (e && e.currency === i) {
                    const i = (0, o.up)(s, e);
                    return {
                        formattedPrice: i,
                        priceTitle: i
                    }
                }
                return e ? {
                    formattedPrice: `(${e.currency})`,
                    priceTitle: `Unsupported currency (${e.currency})`
                } : {}
            }, h = e => {
                try {
                    return {
                        price: (0, o.ot)(e).toFixed(2),
                        priceCurrency: e.currency
                    }
                } catch (i) {
                    return {}
                }
            }, x = (e, i) => (e.images || []).map((e => {
                const s = e.attributes.variants,
                    n = s ? s[i] : null,
                    t = e.attributes.sizes,
                    a = t ? t.find((e => e.name === i)) : null;
                return n || a
            })).filter((e => null != e)), A = e => () => {
                const {
                    history: i,
                    params: s,
                    currentUser: n,
                    callSetInitialValues: t,
                    location: o,
                    routes: r,
                    setInitialValues: c,
                    setInquiryModalOpen: u
                } = e;
                if (n)
                    if ((0, l.dL)(n))
                        if ((0, l.DK)(n)) u(!0);
                        else {
                            const e = {
                                missingAccessRight: d.Py
                            };
                            i.push((0, a.__)("NoAccessPage", r, e, {}))
                        }
                else {
                    const e = {
                        missingAccessRight: d.jr
                    };
                    i.push((0, a.__)("NoAccessPage", r, e, {}))
                } else {
                    const e = {
                        from: `${o.pathname}${o.search}${o.hash}`
                    };
                    t(c, {
                        inquiryModalOpenForListingId: s.id
                    }), i.push((0, a.__)("SignupPage", r, {}, {}), e)
                }
            }, j = e => i => {
                const {
                    history: s,
                    params: n,
                    getListing: t,
                    onSendInquiry: o,
                    routes: r,
                    setInquiryModalOpen: l
                } = e, d = t(new p(n.id)), {
                    message: c
                } = i;
                o(d, c.trim()).then((e => {
                    l(!1), s.push((0, a.__)("OrderDetailsPage", r, {
                        id: e.uuid
                    }, {}))
                })).catch((() => {}))
            }, b = e => i => {
                const {
                    history: s,
                    params: n,
                    currentUser: t,
                    getListing: o,
                    callSetInitialValues: l,
                    onInitializeCardPaymentData: c,
                    routes: u
                } = e, g = o(new p(n.id)), {
                    bookingDates: m,
                    bookingStartTime: v,
                    bookingEndTime: h,
                    bookingStartDate: x,
                    bookingEndDate: A,
                    quantity: j,
                    seats: b,
                    deliveryMethod: f,
                    ...y
                } = i, L = m ? {
                    bookingDates: {
                        bookingStart: m.startDate,
                        bookingEnd: m.endDate
                    }
                } : v && h ? {
                    bookingDates: {
                        bookingStart: (0, r.kU)(v),
                        bookingEnd: (0, r.kU)(h)
                    }
                } : {}, N = Number.parseInt(j, 10), P = Number.isInteger(N) ? {
                    quantity: N
                } : {}, D = Number.parseInt(b, 10), I = {
                    listing: g,
                    orderData: { ...L,
                        ...P,
                        ...Number.isInteger(D) ? {
                            seats: D
                        } : {},
                        ...f ? {
                            deliveryMethod: f
                        } : {},
                        ...y
                    },
                    confirmPaymentError: null
                }, w = !t, {
                    setInitialValues: M
                } = (0, a.yY)("CheckoutPage", u);
                l(M, I, w), c(), s.push((0, a.__)("CheckoutPage", u, {
                    id: g.id.uuid,
                    slug: (0, d.e9)(g.attributes.title)
                }, {}))
            }, f = e => {
                const {
                    title: i,
                    topbar: s,
                    scrollingDisabled: n,
                    children: t
                } = e;
                return (0, m.jsx)(c.YW, {
                    title: i,
                    scrollingDisabled: n,
                    children: (0, m.jsx)(c.JI, {
                        topbar: s,
                        footer: (0, m.jsx)(u.A, {}),
                        children: t
                    })
                })
            }, y = e => {
                const {
                    topbar: i,
                    scrollingDisabled: s,
                    invalidListing: t,
                    intl: a
                } = e;
                return (0, m.jsx)(f, {
                    title: a.formatMessage({
                        id: "ListingPage.errorLoadingListingTitle"
                    }),
                    topbar: i,
                    scrollingDisabled: s,
                    children: (0, m.jsx)("p", {
                        className: g.A.errorText,
                        children: t ? (0, m.jsx)(n.sA, {
                            id: "ListingPage.errorInvalidListingMessage"
                        }) : (0, m.jsx)(n.sA, {
                            id: "ListingPage.errorLoadingListingMessage"
                        })
                    })
                })
            }, L = e => {
                const {
                    topbar: i,
                    scrollingDisabled: s,
                    intl: t
                } = e;
                return (0, m.jsx)(f, {
                    title: t.formatMessage({
                        id: "ListingPage.loadingListingTitle"
                    }),
                    topbar: i,
                    scrollingDisabled: s,
                    children: (0, m.jsx)("p", {
                        className: g.A.loadingText,
                        children: (0, m.jsx)(n.sA, {
                            id: "ListingPage.loadingListingMessage"
                        })
                    })
                })
            }
        },
        44117: (e, i, s) => {
            s.d(i, {
                A: () => A
            });
            s(65043);
            var n = s(44356),
                t = s(69428),
                a = s(98476),
                o = s(65742),
                r = s(81942),
                l = s(70579);
            const d = e => {
                const {
                    heading: i,
                    options: s,
                    selectedOptions: n,
                    showUnselectedOptions: t = !0
                } = e, a = t || (null === n || void 0 === n ? void 0 : n.length) > 0;
                return i && s && a ? (0, l.jsxs)("section", {
                    className: r.A.sectionMultiEnum,
                    children: [(0, l.jsx)(o.DZ, {
                        as: "h2",
                        rootClassName: r.A.sectionHeading,
                        children: i
                    }), (0, l.jsx)(o.Zf, {
                        id: "ListingPage.amenities",
                        options: s,
                        selectedOptions: n,
                        twoColumns: s.length > 5,
                        showUnselectedOptions: t
                    })]
                }) : null
            };
            var c = s(6241),
                u = s(98139),
                g = s.n(u),
                m = s(79818),
                p = s(43212);
            const v = (0, m.EA)((e => {
                    const {
                        dimensions: i,
                        ...s
                    } = e;
                    return (0, l.jsx)("iframe", { ...i,
                        ...s
                    })
                })),
                h = e => {
                    const {
                        className: i,
                        rootClassName: s,
                        youtubeVideoId: n,
                        aspectRatio: t
                    } = e, a = t.indexOf("/") > 0, [d, c] = a ? t.split("/") : [16, 9], u = Number.parseInt(d, 10), m = Number.parseInt(c, 10), p = g()(s || r.A.video, i);
                    return (0, l.jsx)(o.Vh, {
                        className: p,
                        width: u,
                        height: m,
                        children: (0, l.jsx)(v, {
                            src: `https://www.youtube-nocookie.com/embed/${n}?rel=0`,
                            className: r.A.iframe,
                            style: {
                                background: "#000000"
                            },
                            frameBorder: "0",
                            allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture",
                            allowFullScreen: !0,
                            title: "Embedded youtube"
                        })
                    })
                },
                x = e => {
                    const {
                        videoUrl: i,
                        heading: s
                    } = e;
                    if (!i || !s) return null;
                    const n = (0, p.A)(i);
                    return n ? (0, l.jsxs)("section", {
                        className: r.A.sectionEmbeddedYoutubeVideo,
                        children: [s ? (0, l.jsx)(o.DZ, {
                            as: "h2",
                            rootClassName: r.A.sectionHeading,
                            children: s
                        }) : null, (0, l.jsx)(h, {
                            youtubeVideoId: n,
                            aspectRatio: "16/9"
                        })]
                    }) : null
                },
                A = e => {
                    const {
                        publicData: i,
                        metadata: s,
                        listingFieldConfigs: o,
                        categoryConfiguration: r
                    } = e, {
                        key: u,
                        categories: g
                    } = r, m = (0, t.fR)(i, u, 1, g), p = Object.values(m), v = e => (0, t.eh)(p, e), h = (0, t.zR)(i, s, o, "listingType", v) || [];
                    return (0, l.jsxs)(l.Fragment, {
                        children: [(0, l.jsx)(a.A, { ...e,
                            isFieldForCategory: v
                        }), h.map((e => {
                            const {
                                schemaType: i,
                                key: s,
                                ...t
                            } = e;
                            return i === n.Pm ? (0, l.jsx)(d, { ...t
                            }, s) : i === n.Zz ? (0, l.jsx)(c.A, { ...t
                            }, s) : i === n.v$ ? (0, l.jsx)(x, { ...t
                            }, s) : null
                        }))]
                    })
                }
        },
        53901: (e, i, s) => {
            s.d(i, {
                A: () => l
            });
            s(65043);
            var n = s(92174),
                t = s(65742),
                a = s(81942),
                o = s(49239),
                r = (s(92382), s(70579));
            const l = e => {
                const {
                    reviews: i,
                    imageReviews: s,
                    fetchReviewsError: l,
                    onManageDisableScrolling: d
                } = e, c = function(e, i) {
                    return e.map((e => {
                        const s = (0, o.ut)(i) ? i.filter((i => {
                            var s, n;
                            return (null === i || void 0 === i ? void 0 : i.content) === (null === e || void 0 === e || null === (s = e.attributes) || void 0 === s ? void 0 : s.content) && (null === i || void 0 === i ? void 0 : i.rating) === (null === e || void 0 === e || null === (n = e.attributes) || void 0 === n ? void 0 : n.rating)
                        })) : [];
                        if (null !== s && void 0 !== s && s.length) {
                            const i = (0, o.ut)(s) ? s.map((e => e.image)) : [];
                            return { ...e,
                                images: e.images ? e.images.concat(i) : i
                            }
                        }
                        return e
                    }))
                }(i, s);
                return (0, r.jsxs)("section", {
                    className: a.A.sectionReviews,
                    children: [(0, r.jsx)(t.DZ, {
                        as: "h2",
                        rootClassName: a.A.sectionHeadingWithExtraMargin,
                        children: (0, r.jsx)(n.sA, {
                            id: "ListingPage.reviewsTitle",
                            values: {
                                count: i.length
                            }
                        })
                    }), l ? (0, r.jsx)(t.H2, {
                        className: a.A.errorText,
                        children: (0, r.jsx)(n.sA, {
                            id: "ListingPage.reviewsError"
                        })
                    }) : null, (0, r.jsx)(t.Kf, {
                        onManageDisableScrolling: d,
                        reviews: (0, o.ut)(c) ? c : i
                    })]
                })
            }
        },
        63011: (e, i, s) => {
            s.d(i, {
                A: () => v
            });
            s(65043);
            var n = s(98139),
                t = s.n(n),
                a = s(63775),
                o = s(76732),
                r = s(92174),
                l = s(84539),
                d = s(44356),
                c = s(65742),
                u = s(70579);
            const g = e => {
                const {
                    className: i
                } = e;
                return (0, u.jsx)("svg", {
                    className: i,
                    width: "16px",
                    height: "16px",
                    viewBox: "0 0 16 16",
                    version: "1.1",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, u.jsx)("g", {
                        stroke: "none",
                        strokeWidth: "1",
                        fill: "none",
                        fillRule: "evenodd",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: (0, u.jsx)("g", {
                            transform: "translate(-255.000000, -76.000000)",
                            stroke: "#FFFFFF",
                            children: (0, u.jsx)("g", {
                                transform: "translate(0.000000, 60.000000)",
                                children: (0, u.jsxs)("g", {
                                    transform: "translate(256.000000, 16.000000)",
                                    children: [(0, u.jsx)("polygon", {
                                        points: "5.1611 12.8804 0.2121 15.0004 2.3331 10.0504 11.1721 1.2124 14.0001 4.0404"
                                    }), (0, u.jsx)("path", {
                                        d: "M12.1641,5.876 L9.3361,3.048"
                                    }), (0, u.jsx)("path", {
                                        d: "M5.1611,12.8804 L2.3331,10.0504"
                                    })]
                                })
                            })
                        })
                    })
                })
            };
            var m = s(81942);
            const p = e => {
                    const {
                        data: i,
                        routeConfiguration: s,
                        userId: n,
                        userEmail: t,
                        listingId: a,
                        isPendingApproval: o
                    } = e;
                    if (!((null === i || void 0 === i ? void 0 : i.type) && "none" !== i.type && o)) return null;
                    const {
                        type: r,
                        text: d,
                        href: g
                    } = i, p = (0, l.AP)(r, g, s, n, t, a);
                    return "internal" === r && p.route ? (0, u.jsx)(c.GF, {
                        name: p.route.name,
                        to: p.route.to,
                        params: p.route.params,
                        className: m.A.actionBarCTA,
                        children: d
                    }) : (0, u.jsx)(c.Gr, {
                        href: p.link,
                        className: m.A.actionBarCTA,
                        children: d
                    })
                },
                v = e => {
                    var i, s, n;
                    const {
                        rootClassName: l,
                        className: v,
                        isOwnListing: h,
                        listing: x,
                        currentUser: A,
                        editParams: j,
                        showNoPayoutDetailsSet: b
                    } = e, f = t()(l || m.A.actionBar, v), y = x.attributes.state, L = y === d.tu, N = y === d.iz, P = y === d.pe, D = (0, o.Z6)(), I = (0, a._r)(), w = (null === I || void 0 === I || null === (i = I.accessControl) || void 0 === i || null === (s = i.listings) || void 0 === s || null === (n = s.requireApprovalToPublishOptions) || void 0 === n ? void 0 : n.callToAction) || {};
                    if (h && b) return (0, u.jsxs)("div", {
                        className: f,
                        children: [(0, u.jsx)("p", {
                            className: t()(m.A.ownListingText, m.A.missingPayoutDetailsText),
                            children: (0, u.jsx)(r.sA, {
                                id: "ListingPage.addPayoutDetailsMessage"
                            })
                        }), (0, u.jsxs)(c.GF, {
                            className: m.A.addPayoutDetails,
                            name: "StripePayoutPage",
                            children: [(0, u.jsx)(g, {
                                className: m.A.editIcon
                            }), (0, u.jsx)(r.sA, {
                                id: "ListingPage.addPayoutDetails"
                            })]
                        })]
                    });
                    if (h) {
                        var M, C, k;
                        let e = "ListingPage.ownListing";
                        L ? e = "ListingPage.ownListingPendingApproval" : N ? e = "ListingPage.ownClosedListing" : P && (e = "ListingPage.ownListingDraft");
                        const i = P ? "ListingPage.finishListing" : "ListingPage.editListing",
                            s = t()(m.A.ownListingText, {
                                [m.A.ownListingTextPendingApproval]: L
                            }),
                            n = (null === w || void 0 === w ? void 0 : w.type) && "none" !== w.type && L;
                        return (0, u.jsxs)("div", {
                            className: t()(f, {
                                [m.A.actionBarWithCTAEnabled]: n
                            }),
                            children: [(0, u.jsx)("p", {
                                className: t()(s, {
                                    [m.A.CTAEnabled]: n
                                }),
                                children: (0, u.jsx)(r.sA, {
                                    id: e
                                })
                            }), (0, u.jsxs)("span", {
                                className: n ? m.A.linkContainer : m.A.noShrink,
                                children: [(0, u.jsxs)(c.GF, {
                                    className: t()(m.A.editListingLink, {
                                        [m.A.CTAEnabled]: n
                                    }),
                                    name: "EditListingPage",
                                    params: j,
                                    children: [(0, u.jsx)(g, {
                                        className: m.A.editIcon
                                    }), (0, u.jsx)(r.sA, {
                                        id: i
                                    })]
                                }), (0, u.jsx)(p, {
                                    data: w,
                                    routeConfiguration: D,
                                    listingId: null === x || void 0 === x || null === (M = x.id) || void 0 === M ? void 0 : M.uuid,
                                    userId: null === A || void 0 === A || null === (C = A.id) || void 0 === C ? void 0 : C.uuid,
                                    userEmail: null === A || void 0 === A || null === (k = A.attributes) || void 0 === k ? void 0 : k.email,
                                    isPendingApproval: L
                                })]
                            })]
                        })
                    }
                    return N ? (0, u.jsx)("div", {
                        className: f,
                        children: (0, u.jsx)("p", {
                            className: m.A.closedListingText,
                            children: (0, u.jsx)(r.sA, {
                                id: "ListingPage.closedListing"
                            })
                        })
                    }) : null
                }
        },
        98476: (e, i, s) => {
            s.d(i, {
                A: () => u
            });
            var n = s(65043),
                t = s(59894),
                a = s(86178),
                o = s.n(a),
                r = s(81942),
                l = s(65742),
                d = s(70579);

            function c(e) {
                let {
                    label: i,
                    content: s,
                    extraInfo: n,
                    intl: t
                } = e;
                return (0, d.jsxs)("div", {
                    className: r.A.infoBlock,
                    children: [(0, d.jsxs)("span", {
                        children: [i, n ? (0, d.jsx)(l.h4, {
                            info: t.formatMessage({
                                id: "EditListingFeaturesForm.waterDepthExtraInfo"
                            })
                        }) : ""]
                    }), (0, d.jsxs)("span", {
                        children: [s, " "]
                    })]
                })
            }
            const u = function(e) {
                var i, s;
                let {
                    description: a,
                    publicData: l,
                    intl: u
                } = e;
                const {
                    maxBoatSize: g,
                    waterDepth: m,
                    anchorSystemCategories: p,
                    rules: v
                } = l || {}, h = null !== l && void 0 !== l && null !== (i = l.lastInspection) && void 0 !== i && i.date ? o()(null === l || void 0 === l || null === (s = l.lastInspection) || void 0 === s ? void 0 : s.date).format("Do MMM YYYY") : o().unix(null === l || void 0 === l ? void 0 : l.lastInspection).format("Do MMM YYYY"), x = (0, n.useMemo)((() => t.z.find((e => (null === e || void 0 === e ? void 0 : e.key) === p))), [p]), A = u.formatMessage({
                    id: "ListingPage.feetLabel"
                }), j = (0, n.useMemo)((() => [{
                    label: u.formatMessage({
                        id: "ListingPage.maxBoatSize"
                    }),
                    content: `${g} ${A}`
                }, {
                    label: u.formatMessage({
                        id: "ListingPage.waterDepth"
                    }),
                    extraInfo: u.formatMessage({
                        id: "ListingPage.extraInfo"
                    }),
                    content: `${m} ${A}`
                }, h && {
                    label: u.formatMessage({
                        id: "ListingPage.lastInspectionLabel"
                    }),
                    content: h
                }, {
                    label: u.formatMessage({
                        id: "ListingPage.anchorType"
                    }),
                    content: null === x || void 0 === x ? void 0 : x.label
                }].filter(Boolean)), [g, m, h, x, u]), b = null === a || void 0 === a ? void 0 : a.replace(/\u2022/g, "\u2022"), f = null === b || void 0 === b ? void 0 : b.split("\n\n");
                return (0, d.jsxs)("div", {
                    className: r.A.moreInformation,
                    children: [j.map(((e, i) => (0, d.jsx)(c, {
                        label: e.label,
                        content: e.content,
                        extraInfo: null === e || void 0 === e ? void 0 : e.extraInfo,
                        intl: u
                    }, i))), (0, d.jsx)("div", {
                        className: r.A.description,
                        children: null === f || void 0 === f ? void 0 : f.map(((e, i) => (0, d.jsx)("p", {
                            style: {
                                whiteSpace: "pre-line"
                            },
                            children: e
                        }, i)))
                    }), v && (0, d.jsx)("div", {
                        className: r.A.description,
                        children: (0, d.jsx)("p", {
                            children: v
                        })
                    })]
                })
            }
        }
    }
]);
//# sourceMappingURL=7525.05058f45.chunk.js.map