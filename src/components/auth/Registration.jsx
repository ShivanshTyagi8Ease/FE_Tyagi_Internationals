import React, { useState } from "react"
import { registerUser } from "../utils/ApiFunctions"
import { Link } from "react-router-dom"

const Registration = () => {
	const [registration, setRegistration] = useState({
		firstName: "",
		lastName: "",
		email: "",
		aadhaar: "",
		phone: "",
		password: ""
	})

	const [errorMessage, setErrorMessage] = useState("")
	const [successMessage, setSuccessMessage] = useState("")
	const [validationErrors, setValidationErrors] = useState({})

	const handleInputChange = (e) => {
		setRegistration({ ...registration, [e.target.name]: e.target.value })
		// Clear validation error for this field when user starts typing
		if (validationErrors[e.target.name]) {
			setValidationErrors({
				...validationErrors,
				[e.target.name]: ""
			})
		}
	}

	// Validation function
	const validateForm = () => {
		const errors = {}
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		const nameRegex = /^[A-Za-z\s]+$/
		const passwordMinLength = 6

		// First Name validation
		if (!registration.firstName.trim()) {
			errors.firstName = "First name is required"
		} else if (!nameRegex.test(registration.firstName)) {
			errors.firstName = "First name should contain only letters"
		} else if (registration.firstName.trim().length < 2) {
			errors.firstName = "First name should be at least 2 characters long"
		}

		// Last Name validation
		if (!registration.lastName.trim()) {
			errors.lastName = "Last name is required"
		} else if (!nameRegex.test(registration.lastName)) {
			errors.lastName = "Last name should contain only letters"
		} else if (registration.lastName.trim().length < 2) {
			errors.lastName = "Last name should be at least 2 characters long"
		}

		// Email validation
		if (!registration.email.trim()) {
			errors.email = "Email is required"
		} else if (!emailRegex.test(registration.email)) {
			errors.email = "Please enter a valid email address"
		}

		// Aadhaar validation (12 digits)
		if (!registration.aadhaar.trim()) {
			errors.aadhaar = "Aadhaar number is required"
		} else if (!/^\d{12}$/.test(registration.aadhaar)) {
			errors.aadhaar = "Aadhaar number must be exactly 12 digits"
		}

		// Phone validation (10 digits)
		if (!registration.phone.trim()) {
			errors.phone = "Phone number is required"
		} else if (!/^\d{10}$/.test(registration.phone)) {
			errors.phone = "Phone number must be exactly 10 digits"
		}

		// Password validation
		if (!registration.password) {
			errors.password = "Password is required"
		} else if (registration.password.length < passwordMinLength) {
			errors.password = `Password must be at least ${passwordMinLength} characters long`
		}

		return errors
	}

	const handleRegistration = async (e) => {
		e.preventDefault()
		
		// Validate form before submission
		const errors = validateForm()
		setValidationErrors(errors)

		// If there are validation errors, stop submission
		if (Object.keys(errors).length > 0) {
			setErrorMessage("Please fix the validation errors below")
			setTimeout(() => {
				setErrorMessage("")
			}, 5000)
			return
		}

		try {
			const result = await registerUser(registration)
			setSuccessMessage(result)
			setErrorMessage("")
			setValidationErrors({})
			setRegistration({ 
				firstName: "", 
				lastName: "", 
				email: "", 
				aadhaar: "", 
				phone: "", 
				password: "" 
			})
		} catch (error) {
			setSuccessMessage("")
			setErrorMessage(`Registration error: ${error.message}`)
		}
		
		setTimeout(() => {
			setErrorMessage("")
			setSuccessMessage("")
		}, 5000)
	}

	return (
		<section className="container col-6 mt-5 mb-5">
			{errorMessage && <p className="alert alert-danger">{errorMessage}</p>}
			{successMessage && <p className="alert alert-success">{successMessage}</p>}

			<h2>Register</h2>
			<form onSubmit={handleRegistration}>
				<div className="mb-3 row">
					<label htmlFor="firstName" className="col-sm-2 col-form-label">
						First Name
					</label>
					<div className="col-sm-10">
						<input
							id="firstName"
							name="firstName"
							type="text"
							className={`form-control ${validationErrors.firstName ? 'is-invalid' : ''}`}
							value={registration.firstName}
							onChange={handleInputChange}
						/>
						{validationErrors.firstName && (
							<div className="invalid-feedback">{validationErrors.firstName}</div>
						)}
					</div>
				</div>

				<div className="mb-3 row">
					<label htmlFor="lastName" className="col-sm-2 col-form-label">
						Last Name
					</label>
					<div className="col-sm-10">
						<input
							id="lastName"
							name="lastName"
							type="text"
							className={`form-control ${validationErrors.lastName ? 'is-invalid' : ''}`}
							value={registration.lastName}
							onChange={handleInputChange}
						/>
						{validationErrors.lastName && (
							<div className="invalid-feedback">{validationErrors.lastName}</div>
						)}
					</div>
				</div>

				<div className="mb-3 row">
					<label htmlFor="email" className="col-sm-2 col-form-label">
						Email
					</label>
					<div className="col-sm-10">
						<input
							id="email"
							name="email"
							type="email"
							className={`form-control ${validationErrors.email ? 'is-invalid' : ''}`}
							value={registration.email}
							onChange={handleInputChange}
						/>
						{validationErrors.email && (
							<div className="invalid-feedback">{validationErrors.email}</div>
						)}
					</div>
				</div>

				<div className="mb-3 row">
					<label htmlFor="aadhaar" className="col-sm-2 col-form-label">
						Aadhaar
					</label>
					<div className="col-sm-10">
						<input
							id="aadhaar"
							name="aadhaar"
							type="number"
							className={`form-control ${validationErrors.aadhaar ? 'is-invalid' : ''}`}
							value={registration.aadhaar}
							onChange={handleInputChange}
						/>
						{validationErrors.aadhaar && (
							<div className="invalid-feedback">{validationErrors.aadhaar}</div>
						)}
					</div>
				</div>

				<div className="mb-3 row">
					<label htmlFor="phone" className="col-sm-2 col-form-label">
						Phone No.
					</label>
					<div className="col-sm-10">
						<input
							id="phone"
							name="phone"
							type="number"
							className={`form-control ${validationErrors.phone ? 'is-invalid' : ''}`}
							value={registration.phone}
							onChange={handleInputChange}
						/>
						{validationErrors.phone && (
							<div className="invalid-feedback">{validationErrors.phone}</div>
						)}
					</div>
				</div>

				<div className="mb-3 row">
					<label htmlFor="password" className="col-sm-2 col-form-label">
						Password
					</label>
					<div className="col-sm-10">
						<input
							type="password"
							className={`form-control ${validationErrors.password ? 'is-invalid' : ''}`}
							id="password"
							name="password"
							value={registration.password}
							onChange={handleInputChange}
						/>
						{validationErrors.password && (
							<div className="invalid-feedback">{validationErrors.password}</div>
						)}
					</div>
				</div>

				<div className="mb-3">
					<button type="submit" className="btn btn-hotel" style={{ marginRight: "10px" }}>
						Register
					</button>
					<span style={{ marginLeft: "10px" }}>
						Already have an account? <Link to={"/login"}>Login</Link>
					</span>
				</div>
			</form>
		</section>
	)
}

export default Registration