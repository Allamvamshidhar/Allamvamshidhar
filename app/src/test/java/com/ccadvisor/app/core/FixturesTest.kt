package com.ccadvisor.app.core

import org.junit.Assert.assertNotNull
import org.junit.Test

/** Guards the screenshot fixtures that the Phase 2 parser tests will use. */
class FixturesTest {
    private val fixtures = listOf(
        "expired_renew_personal_career.jpg",
        "expired_renew_row_popup.jpg",
        "expired_yoursquad_terminate_personal_career.jpg",
        "expired_yoursquad_terminate_combined_career.jpg",
        "expired_yoursquad_terminate_combined_current_year.jpg",
        "new_domestic_combined_current_year.jpg",
        "new_overseas_batting_firstclass_current_year.jpg",
        "new_youth_dropdown_view_open.jpg",
        "new_youth_dropdown_matchtype_open.jpg",
        "new_youth_dropdown_timeperiod_open.jpg",
        "new_yoursquad_combined_current_year.jpg",
        "popup_offers_made_none.jpg",
        "popup_team_development_budget.jpg",
        "profile_records_career.jpg",
        "profile_bat_form.jpg",
        "profile_bowl_form.jpg",
        "profile_personal.jpg",
    )

    @Test
    fun allFixturesPresent() {
        for (f in fixtures) assertNotNull("missing fixture $f", javaClass.classLoader!!.getResource("fixtures/$f"))
    }
}
