package in.adarsh.connfigure;

 
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

import in.adarsh.service.myservice;

@Configuration
public class myconfig {
	
	// all methods type are Interfaces but return type is their own impliement classes
	
	@Bean
	 public PasswordEncoder passEncode() {
		return new BCryptPasswordEncoder();
	}
	
	@Bean
	 public AuthenticationProvider useBothPasswordEncoderAndService(myservice myservice, PasswordEncoder password) {
		DaoAuthenticationProvider provider = new DaoAuthenticationProvider(myservice);
		provider.setPasswordEncoder(password);
		return provider;
	}

	@Bean
	public SecurityFilterChain secuurity(HttpSecurity http) {
		return http.csrf(c->c.disable())
				.authorizeHttpRequests(auth->auth.requestMatchers("/home","/add","/delete/{id}")
						.permitAll().anyRequest().authenticated()
						).httpBasic(Customizer.withDefaults())
				.build();		
	}
	

}
