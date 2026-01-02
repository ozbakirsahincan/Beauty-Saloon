package dto

// ========================
// ADMIN DTOs
// ========================

// AdminLoginRequest - Admin/Personel giriş isteği
type AdminLoginRequest struct {
	Email    string `json:"email" validate:"required,email"`
	Password string `json:"password" validate:"required"`
}

// AdminAuthResponse - Admin giriş yanıt
type AdminAuthResponse struct {
	Token string   `json:"token"`
	User  UserDTO  `json:"user"`
}
