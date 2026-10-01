/* =========================================================
   CONTACT FORM - PARSLEY.JS VALIDATION
   Rules HTML me hain (required, minlength, data-parsley-*).
   Yaha sirf Parsley ki settings + submit handling hai.
========================================================= */
(function($){
    "use strict";

    if(!$ || !$.fn.parsley){
        console.warn("jQuery / Parsley.js is not load");
        return;
    }

    /* =====================================================
       CUSTOM PHONE VALIDATOR
    ===================================================== */
    window.Parsley.addValidator("phonedigits", {
        requirementType: "string",

        validateString: function (value) {
            var digits = value.replace(/\D/g, "");
            return digits.length >= 7 && digits.length <= 15;
        },

        messages: {
            en: "Phone number must contain 7-15 digits."
        }
    });

    /* =====================================================
       ACCESSIBILITY
    ===================================================== */
    window.Parsley.on("field:error", function () {
        this.$element.attr("aria-invalid", "true");
    });

    window.Parsley.on("field:success", function () {
        this.$element.attr("aria-invalid", "false");
    });

    /* =====================================================
       DOCUMENT READY
    ===================================================== */
    $(function () {

        var $form = $("#contactForm");

        if (!$form.length) {
            console.warn("#contactForm nahi mila.");
            return;
        }

        var $message = $("#formMessage");
        var $submitButton = $form.find('button[type="submit"]');

        /* =================================================
           INITIALIZE PARSLEY
        ================================================= */
        var parsleyForm = $form.parsley({
            errorClass: "invalid",
            successClass: "valid",

            trigger: "blur",
            triggerAfterFailure: "input",

            errorsWrapper: '<span class="field-error-list"></span>',
            errorTemplate: "<span></span>",

            errorsContainer: function (field) {
                return field.$element
                    .closest(".field")
                    .find(".field-error");
            }
        });

        /* =================================================
           MESSAGE FUNCTION
        ================================================= */
        function setMessage(text, type) {

            $message
                .text(text)
                .attr(
                    "class",
                    "form-message" + (type ? " " + type : "")
                );
        }

        /* =================================================
           FORM SUBMIT
           
           IMPORTANT:
           Native submit ko yahi par prevent karenge.
        ================================================= */
        $form.on("submit", function (e) {

            /* Browser ka normal submit STOP */
            e.preventDefault();
            e.stopPropagation();

            /* Parsley validation */
            var isValid = parsleyForm.validate();

            if (!isValid) {

                setMessage(
                    "Please correct the highlighted fields.",
                    "error"
                );

                return false;
            }

            /* Prevent multiple clicks */
            $submitButton.prop("disabled", true);
            $submitButton.text("Sending...");

            setMessage(
                "Sending your message...",
                ""
            );

            /* =============================================
               FORM DATA
            ============================================= */
            var formData = new FormData($form[0]);

            /* =============================================
               WEB3FORMS API
            ============================================= */
            fetch($form.attr("action"), {
                method: "POST",
                body: formData
            })
                .then(function (response) {

                    if (!response.ok) {
                        throw new Error(
                            "Network response was not OK"
                        );
                    }

                    return response.json();
                })

                .then(function (data) {

                    console.log(
                        "Web3Forms Response:",
                        data
                    );

                    if (data.success) {

                        setMessage(
                            "Thank you for contacting us! Your message has been received. We’ll get back to you soon.",
                            "success"
                        );

                        /* Clear form */
                        $form[0].reset();

                        /* Reset Parsley */
                        parsleyForm.reset();

                    } else {

                        setMessage(
                            data.message ||
                            "Something went wrong. Please try again.",
                            "error"
                        );
                    }
                })

                .catch(function (error) {

                    console.error(
                        "Web3Forms Error:",
                        error
                    );

                    setMessage(
                        "Unable to send your message. Please try again later.",
                        "error"
                    );
                })

                .finally(function () {

                    $submitButton.prop(
                        "disabled",
                        false
                    );

                    $submitButton.text("Submit");
                });

            return false;
        });

        /* =================================================
           REMOVE OLD MESSAGE WHEN USER TYPES
        ================================================= */
        $form.on("input", function () {

            if ($message.text()) {
                setMessage("", "");
            }

        });

    });

})(window.jQuery);
